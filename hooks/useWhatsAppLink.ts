"use client";

import { getDefaultWhatsAppLink, normalizeWhatsAppNumber } from "@/lib/whatsapp/whatsapp";

export const useWhatsAppLink = () => {
  const number = normalizeWhatsAppNumber(process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER);
  return { href: number ? getDefaultWhatsAppLink() : null };
};
