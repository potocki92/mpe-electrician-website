import { ShieldCheck, HardHat, ReceiptText } from "lucide-react";

export const HERO_STATS = [
  {
    icon: <ShieldCheck className="w-8 h-8 stroke-[1.5]" />,
    value: "Czysty Montaż",
    label: "Bez pyłu i gruzu",
  },
  {
    icon: <HardHat className="w-8 h-8 stroke-[1.5]" />,
    value: "Uprawnienia SEP",
    label: "Eksploatacja i Dozór",
  },
  {
    icon: <ReceiptText className="w-8 h-8 stroke-[1.5]"/>,
    value: "Pełna Gwarancja",
    label: "Faktura i ubezpieczenie",
  },
];

export const HERO_CONTENT = {
  location: "Jelenia Góra • Bolesławiec • Okolice",
  titleMain: "Nowoczesne Instalacje",
  titleAccent: "Dla Twojego Domu",
  descriptionMain:
    "Kompleksowe Wykonawstwo • Inteligentne Rozwiązania • Pomiary",
  badgeText: "Standardy 2025 (Normy PN-HD 60364)",
  descriptionSub:
    "Budujesz dom? Zadbaj o instalację, która będzie bezpieczna, estetyczna i gotowa na przyszłość. Gwarantuję czysty montaż i pełną dokumentację do odbioru budynku.",
  ctaText: "Poproś o darmową wycenę",
  ctaSubText: "Analiza projektu w 24h • Bez zobowiązań",
};
