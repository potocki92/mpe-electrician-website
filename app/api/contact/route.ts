import { NextRequest, NextResponse } from "next/server";

import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";
import {
  sendNotificationBackend,
  NotificationPayload,
} from "@/lib/api/notification.backend";
import { reportError } from "@/lib/error/error.report";
import { createAppError } from "@/lib/error/error.utils";
import { checkFormRateLimit } from "@/lib/supabase/form-rate-limit-queries";
import { leadsServiceAdmin } from "@/lib/supabase/leads-service-admin";

const getClientIp = (req: NextRequest): string => {
  const xForwardedFor = req.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    return xForwardedFor.split(",")[0].trim();
  }

  const xRealIp = req.headers.get("x-real-ip");
  if (xRealIp) return xRealIp;

  const vercelIp = req.headers.get("x-vercel-forwarded-for");
  if (vercelIp) return vercelIp.split(",")[0].trim();

  return "::1";
};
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
    const e = createAppError({
      registryKey: "INVALID_INPUT",
      userMessage: "Nieprawidłowe dane w formularzu",
      meta: { details: parseResult.error.format() },
    });
    reportError(e, "[Contact API] Validation failed");
    return NextResponse.json({ error: e.userMessage }, { status: 400 });
  }

  const formData = parseResult.data;
  const sessionId = getClientIp(req);

  const rateLimit = await checkFormRateLimit(sessionId);
  if (!rateLimit.allowed) {
    const e = createAppError({
      registryKey: "RATE_LIMIT",
      userMessage: "Za dużo prób, spróbuj później",
      meta: { retryAfter: rateLimit.retryAfter },
    });
    reportError(e, "[Contact API] Rate limit hit");
    return NextResponse.json(
      { error: e.userMessage, retryAfter: rateLimit.retryAfter },
      { status: 429 },
    );
  }

  let attachmentUrl: string | null = null;
  if (formData.attachments) {
    try {
      attachmentUrl = await leadsServiceAdmin.uploadAttachment(
        formData.attachments,
      );
    } catch (err) {
      const e = createAppError({
        registryKey: "DATABASE_ERROR",
        message: (err as any)?.message,
        userMessage: "Nie udało się przesłać załącznika",
        meta: { sessionId, attachments: formData.attachments },
      });
      reportError(e, "[Contact API] Attachment upload failed");
      return NextResponse.json(
        { error: "Failed to upload attachment" },
        { status: 500 },
      );
    }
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
    const e = createAppError({
      registryKey: "DATABASE_ERROR",
      message: (err as any)?.message,
      meta: { sessionId, formData },
    });
    reportError(e, "[Contact API] Lead insert failed");
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }

  try {
    const notificationPayload: NotificationPayload = {
      leadId: savedLead.id,
      serviceNames: formData.services || [],
    };
    const notificationResult =
      await sendNotificationBackend(notificationPayload);
    if (!notificationResult.success) {
      const e = createAppError({
        registryKey: "NETWORK",
        userMessage: "Nie udało się wysłać powiadomienia",
        meta: {
          sessionId,
          payload: notificationPayload,
          error: notificationResult.error,
        },
      });
      reportError(e, "[Contact API] Notification failed");
    }
  } catch (err) {
    const e = createAppError({
      registryKey: "NETWORK",
      message: (err as any)?.message,
      userMessage: "Błąd wysyłania powiadomienia",
      meta: { sessionId },
    });
    reportError(e, "[Contact API] Notification exception");
  }

  try {
    await trackServerEvent("CONTACT_FORM_SENT", {
      sessionId,
      userAgent: req.headers.get("user-agent") ?? undefined,
    });
  } catch (err) {
    const e = createAppError({
      registryKey: "ANALYTICS_ERROR",
      message: (err as any)?.message,
      meta: { sessionId },
    });
    reportError(e, "[Contact API] Analytics tracking failed");
  }

  return NextResponse.json({ lead: savedLead });
}
