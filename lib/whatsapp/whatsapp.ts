export function normalizeWhatsAppNumber(value?: string): string {
  if (!value || !/^[+\d\s().-]+$/.test(value)) return "";
  const digits = value.replace(/\D/g, "").replace(/^00/, "");
  const international = digits.length === 9 && !/^\s*(?:\+|00)/.test(value)
    ? "48" + digits
    : digits;
  return /^[1-9]\d{7,14}$/.test(international) ? international : "";
}

/**
 * Generates a WhatsApp link for a phone number and message.
 */
export const getWhatsAppLink = (phoneNumber: string, message: string): string => {
  const sanitizedNumber = normalizeWhatsAppNumber(phoneNumber);
  if (!sanitizedNumber) throw new Error("Invalid WhatsApp phone number");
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
