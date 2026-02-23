"use client";

/**
 * Buduje link WhatsApp z domyślną treścią wiadomości dla CTA kontaktowego.
 */
export const useWhatsAppLink = () => {
  const number = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;
  const message = "Dzień dobry! Chciałbym zapytać o usługi elektryczne MPE.";

  /**
   * Zwraca gotowy URL do otwarcia rozmowy WhatsApp.
   */
  const getLink = (): string => {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  };

  return { getLink };
};
