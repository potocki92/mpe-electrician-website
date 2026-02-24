import { waitUntil } from "@vercel/functions";

import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";
import { createAppError } from "@/lib/error/error.utils";
import { checkFormRateLimit } from "@/lib/supabase/form-rate-limit-queries";
import { leadsServiceAdmin } from "@/lib/supabase/leads-service-admin";

import { mapContactToLeadInsert } from "./contact.mapper";

export type ContactUseCaseInput = ContactFormValues & { sessionId: string };

/**
 * Obsługuje pełny scenariusz wysyłki formularza kontaktowego.
 *
 * Zakres:
 * - ochrona przed duplikacją po `sessionId`,
 * - kontrola limitu zgłoszeń,
 * - opcjonalny upload załącznika,
 * - zapis leada,
 * - asynchroniczne wysłanie eventu analitycznego.
 *
 * @param payload - Zwalidowane dane formularza wraz z kontekstem sesji.
 * @returns Zapisany rekord leada.
 * @throws AppError Gdy wystąpi błąd konfliktu, limitu lub operacji bazodanowych.
 */
export async function handleContactForm(payload: ContactUseCaseInput) {
  const { sessionId, attachments, ...formData } = payload;

  const alreadySubmitted = await leadsServiceAdmin.hasLeadBySessionId(sessionId);

  if (alreadySubmitted) {
    throw createAppError({
      registryKey: "CONFLICT",
      userMessage: "Formularz został już wcześniej wysłany",
      meta: { sessionId },
    });
  }

  const rateLimit = await checkFormRateLimit(sessionId);

  if (!rateLimit.allowed) {
    throw createAppError({
      registryKey: "RATE_LIMIT",
      meta: { retryAfter: rateLimit.retryAfter },
    });
  }

  let attachmentUrl: string | null = null;
  if (attachments && attachments instanceof File) {
    try {
      attachmentUrl = await leadsServiceAdmin.uploadAttachment(attachments);
    } catch (err: any) {
      throw createAppError({
        registryKey: "DATABASE_ERROR",
        message: err?.message,
        userMessage: "Nie udało się przesłać załącznika",
        meta: { attachments, sessionId },
      });
    }
  }

  let savedLead;
  try {
    const leadInsert = mapContactToLeadInsert({
      formData,
      sessionId,
      attachmentUrl,
    });

    savedLead = await leadsServiceAdmin.createLead(leadInsert);
  } catch (err: any) {
    throw createAppError({
      registryKey: "DATABASE_ERROR",
      message: err?.message,
      meta: { formData, sessionId },
    });
  }

  waitUntil(
    Promise.allSettled([
      trackServerEvent("CONTACT_FORM_SENT", { sessionId }).catch((err) =>
        console.error("[Contact UseCase] Błąd analityki:", err),
      ),
    ]),
  );

  return { lead: savedLead };
}
