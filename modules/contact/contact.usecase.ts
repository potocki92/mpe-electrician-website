import { waitUntil } from "@vercel/functions";
import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";
import { createAppError } from "@/lib/error/error.utils";
import { checkFormRateLimit, markFormRateLimit } from "@/lib/supabase/form-rate-limit-queries";
import { leadsServiceAdmin } from "@/lib/supabase/leads-service-admin";
import { mapContactToLeadInsert } from "./contact.mapper";

export type ContactUseCaseInput = ContactFormValues & { sessionId: string };

export async function handleContactForm(payload: ContactUseCaseInput): Promise<{ contactId: string; duplicate: boolean }> {
  const { sessionId, attachments, submissionId: clientId, ...formData } = payload;
  const submissionId = clientId ?? crypto.randomUUID();
  // Check before rate-limiting: a retry of an already saved request is a success.
  const existing = await leadsServiceAdmin.getLeadId(submissionId);
  if (existing) return { contactId: existing, duplicate: true };

  const rate = await checkFormRateLimit(sessionId);
  if (!rate.allowed) {
    throw createAppError({ registryKey: "RATE_LIMIT", userMessage: "Zbyt wiele zgłoszeń. Odczekaj minutę i spróbuj ponownie." });
  }
  const serviceNames = await leadsServiceAdmin.resolveServiceNames(formData.services);
  if (!serviceNames) {
    throw createAppError({ registryKey: "INVALID_INPUT", userMessage: "Wybrana usługa nie jest już dostępna. Wróć do pierwszego kroku i popraw wybór." });
  }

  let attachmentUrl: string | null = null;
  if (attachments instanceof File) {
    try {
      attachmentUrl = await leadsServiceAdmin.uploadAttachment(attachments);
      if (!attachmentUrl) throw new Error("Missing attachment URL");
    } catch {
      throw createAppError({ registryKey: "UPLOAD_ERROR", userMessage: "Nie udało się przesłać załącznika. Spróbuj ponownie lub usuń plik." });
    }
  }
  try {
    await leadsServiceAdmin.createLead(mapContactToLeadInsert({ formData, submissionId, sessionId, serviceNames, attachmentUrl }));
  } catch (error) {
    // Primary key protects against concurrent requests from the same draft.
    const code = error && typeof error === "object" && "code" in error ? error.code : null;
    if (code === "23505" && await leadsServiceAdmin.getLeadId(submissionId)) {
      await leadsServiceAdmin.removeAttachment(attachmentUrl).catch(() => undefined);
      return { contactId: submissionId, duplicate: true };
    }
    // A DB error may mean unknown commit status; avoid deleting a file used by a saved lead.
    const saved = await leadsServiceAdmin.getLeadId(submissionId).catch(() => null);
    if (saved) return { contactId: saved, duplicate: true };
    throw createAppError({ registryKey: "DATABASE_ERROR", userMessage: "Nie udało się potwierdzić zapisu zgłoszenia. Spróbuj ponownie." });
  }
  // An auxiliary failure after a successful insert must never report a failed submission.
  await markFormRateLimit(sessionId).catch(() => console.warn("Contact rate-limit marker failed"));
  try {
    waitUntil(trackServerEvent("CONTACT_FORM_SENT", { sessionId }).catch(() => undefined));
  } catch { /* Analytics is independent of the contact workflow. */ }
  return { contactId: submissionId, duplicate: false };
}
