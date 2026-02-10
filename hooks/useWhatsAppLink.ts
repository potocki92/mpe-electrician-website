"use client";
export const useWhatsAppLink = () => {
  const number = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;
  const message = "Dzień dobry! Chciałbym zapytać o usługi elektryczne MPE.";

  const getLink = () => {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  };

  return { getLink };
};
