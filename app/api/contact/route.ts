import { NextRequest, NextResponse } from "next/server";

import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { getDeviceType, trackEvent } from "@/lib/analytics";
import { checkFormRateLimit } from "@/lib/supabase/form-rate-limit-queries";
import { leadsServiceAdmin } from "@/lib/supabase/leads-service-admin";
import { sendNotificationBackend, NotificationPayload } from "@/lib/api/notification.backend"

function getClientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "::1"
  );
}
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parseResult = ContactFormSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parseResult.error.format() },
      { status: 400 },
    );
  }

  const formData = parseResult.data;
  const ip = getClientIp(req);
  const sessionId = ip;
  const rateLimit = await checkFormRateLimit(sessionId);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions", retryAfter: rateLimit.retryAfter },
      { status: 429 },
    );
  }

  let attachmentUrl: string | null = null;
  if (formData.attachments) {
    attachmentUrl = await leadsServiceAdmin.uploadAttachment(formData.attachments);
  }

  let savedLead;
  try {
    savedLead = await leadsServiceAdmin.createLead({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      service_type: formData.services,
      preferred_date: formData.preferredDate
        ? formData.preferredDate.toISOString()
        : null,
      message: formData.message ?? null,
      file_url: attachmentUrl,
      status: "new",
      created_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[Contact API] Lead insert failed", err);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }

  try {
    const notificationPayload: NotificationPayload = {
      leadId: savedLead.id,
      serviceNames: formData.services || [],
    };
    const notificationResult = await sendNotificationBackend(notificationPayload);
    if (!notificationResult.success) {
      console.error("[Contact API] Notification failed", notificationResult.error);
    }
  } catch (err) {
    console.error("[Contact API] Notification failed", err);
}
  try {
    await trackEvent({
      event: "form_submit",
      formId: "contact_form",
      page: "/contact",
      device: getDeviceType(req.headers.get("user-agent") || undefined),
      sessionId,
    });
  } catch (err) {
    console.error("[Contact API] Analytics tracking failed", err);
  }

  return NextResponse.json({ lead: savedLead });
}
