import { validateContact } from "./contact.validation";
import { saveContact } from "./contact.usecase";
import { sendNotification } from "@/modules/notification/notification.usecase";
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";
import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";

export const contactOrchestrator = async (input: unknown) => {
  // 1️⃣ Walidacja
  const validated: ContactFormValues = validateContact(input);

  // 2️⃣ Zapis do bazy
  const contact = await saveContact(validated);

  // 3️⃣ Równolegle: mail + analytics
  await Promise.allSettled([
  sendNotification(contact),
  trackServerEvent("CONTACT_FORM_SENT", { sessionId: contact.sessionId }),
]);

  return {
    success: true,
    contactId: contact.id,
  };
};