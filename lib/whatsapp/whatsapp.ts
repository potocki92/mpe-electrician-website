/**
 * Generates a WhatsApp link for a phone number and message.
 */
export const getWhatsAppLink = (phoneNumber: string, message: string): string => {
  if (!phoneNumber) throw new Error("WhatsApp phone number is required");
  const sanitizedNumber = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Returns a WhatsApp link using the environment-configured phone number.
 */
export const getDefaultWhatsAppLink = (
  message = "Dzień dobry! Chciałbym zapytać o usługi elektryczne MPE."
): string => {
  const number = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;
  if (!number)
    throw new Error(
      "NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER is not defined in environment variables."
    );
  return getWhatsAppLink(number, message);
};
