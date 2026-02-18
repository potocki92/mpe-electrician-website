// modules/contact/contact.usecase.ts
import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { createAppError } from "@/lib/error/error.utils";
import { checkFormRateLimit } from "@/lib/supabase/form-rate-limit-queries";
import { leadsServiceAdmin } from "@/lib/supabase/leads-service-admin";
import { sendNotificationBackend, NotificationPayload } from "@/lib/api/notification.backend";
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";

export type ContactUseCaseInput = ContactFormValues & { sessionId: string };

export async function handleContactForm(input: ContactUseCaseInput) {
  const { sessionId, attachments, ...formData } = input;

  // 1️⃣ Rate-limit
  const rateLimit = await checkFormRateLimit(sessionId);
  if (!rateLimit.allowed) {
    throw createAppError("RATE_LIMIT", { meta: { retryAfter: rateLimit.retryAfter } });
  }

  // 2️⃣ Upload załączników
  let attachmentUrl: string | null = null;
  if (attachments) {
    try {
      attachmentUrl = await leadsServiceAdmin.uploadAttachment(attachments);
    } catch (err: any) {
      throw createAppError("DATABASE_ERROR", {
        message: err?.message,
        userMessage: "Nie udało się przesłać załącznika",
        meta: { attachments, sessionId },
      });
    }
  }

  // 3️⃣ Insert lead do bazy
  let savedLead;
  try {
    savedLead = await leadsServiceAdmin.createLead({
      ...formData,
      file_url: attachmentUrl,
      status: "new",
      created_at: new Date().toISOString(),
    });
  } catch (err: any) {
    throw createAppError("DATABASE_ERROR", { message: err?.message, meta: { formData, sessionId } });
  }

  // 4️⃣ Side-effect: powiadomienie i analytics (fire-and-forget)
  const notificationPayload: NotificationPayload = {
    leadId: savedLead.id,
    serviceNames: formData.services || [],
  };
  void sendNotificationBackend(notificationPayload).catch(() => {});
  void trackServerEvent("CONTACT_FORM_SENT", { sessionId }).catch(() => {});

  return { lead: savedLead };
}