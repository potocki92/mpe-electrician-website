import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";

import { handleContactForm } from "./contact.usecase";
import { validateContact } from "./contact.validation";

export type ContactOrchestratorInput = ContactFormValues & {
  sessionId: string;
};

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
    contactId: result.lead.id,
  };
}
