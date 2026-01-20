"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "48123456789"; // Replace with actual number
const WHATSAPP_MESSAGE = "Dzień dobry! Chciałbym zapytać o usługi elektryczne.";

export function WhatsAppButton() {
  const handleClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:bg-[#20BA5C] hover:scale-105 transition-all duration-300 group"
      aria-label="Kontakt przez WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-medium hidden sm:inline">WhatsApp</span>
    </button>
  );
}
