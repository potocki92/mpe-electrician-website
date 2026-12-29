import type { ContactFormValues } from "@/components/features/contact/contact_form/types";

import { handleContactForm } from "./contact.usecase";
import { validateContact } from "./contact.validation";

export type ContactOrchestratorInput = ContactFormValues & {
  sessionId: string;
};

/**
 * Orkiestruje wejście do workflow formularza kontaktowego.
 *
 * Odpowiada za walidację danych wejściowych i przekazanie ich do use case
 * wraz z wymaganym identyfikatorem sesji.
 *
 * @param payload - Surowy payload formularza.
 * @param sessionId - Identyfikator sesji klienta.
 * @returns Informację o sukcesie oraz identyfikator utworzonego kontaktu.
 * @throws Error Gdy `sessionId` nie został przekazany.
 * @throws AppError Gdy walidacja lub use case zakończą się błędem.
 */
export async function contactOrchestrator(payload: unknown, sessionId: string) {
  if (!sessionId) {
    throw new Error("Missing sessionId");
  }

  const validated: ContactFormValues = validateContact(payload);

  const result = await handleContactForm({
    ...validated,
    sessionId,
  });

  return {
    success: true,
    contactId: result.contactId,
    duplicate: result.duplicate,
  };
}
