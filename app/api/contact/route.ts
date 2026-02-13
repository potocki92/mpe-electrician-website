import { NextRequest, NextResponse } from "next/server";

import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { getDeviceType, trackEvent } from "@/lib/analytics";
import { checkFormRateLimit } from "@/lib/supabase/form-rate-limit-queries";
import { leadsService } from "@/lib/supabase/leads-service";

function getClientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export const runtime = "nodejs";

export async function POST(req: NextRequest) {

  // 1️⃣ Parsowanie JSON
  let body: unknown;
  try {
    body = await req.json();
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 2️⃣ Walidacja Zod
  const parseResult = ContactFormSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parseResult.error.format() },
      { status: 400 }
    );
  }

  const formData = parseResult.data;

  // 3️⃣ Rate limiting
  const ip = getClientIp(req);
  const sessionId = ip;
  const rateLimit = await checkFormRateLimit(sessionId);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions", retryAfter: rateLimit.retryAfter },
      { status: 429 }
    );
  }

  // 4️⃣ Upload attachment jeśli istnieje
  let attachmentUrl: string | null = null;
  if (formData.attachments) {
    attachmentUrl = await leadsService.uploadAttachment(formData.attachments);
  }

  // 5️⃣ Zapis leadu do Supabase
  try {
    await leadsService.createLead({
      name: formData.name,
      email: formData.email,
      message: formData.message,
      session_id: sessionId,
      ip,
      attachment_url: attachmentUrl,
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[Contact API] Lead insert failed", err);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }

  // 6️⃣ Track event do Supabase Analytics (nie blokuje użytkownika)
  try {
    await trackEvent({
      event: "form_submit",
      formId: "contact_form",
      page: "/contact",
      device: getDeviceType(),
      sessionId,
    });
  } catch (err) {
    console.error("[Contact API] Analytics tracking failed", err);
  }

  // 7️⃣ Możesz też wysłać event do GA4 / Plausible
  // np. await sendToGA4({ event: "form_submit", ...formData });

  return NextResponse.json({ ok: true });
}
