import { ShieldCheck, CalendarCheck, Shield } from "lucide-react";

export const HERO_STATS = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-yellow-500" />,
    value: "100%",
    label: "Precyzja VDE",
  },
  {
    icon: <CalendarCheck className="w-10 h-10 text-yellow-500" />,
    value: "+2 lata",
    label: "DOŚWIADCZENIA",
  },
  {
    icon: <Shield className="w-10 h-10 text-yellow-500" />,
    value: "Gwarancja",
    label: "Bezpieczeństwa",
  },
];

export const HERO_CONTENT = {
  location: "Jelenia Góra • Bolesławiec",
  titleMain: "Instalacje Elektryczne",
  titleAccent: "w Domach Jednorodzinnych",
  descriptionMain: "Kompleksowe Wykonawstwo • Pomiary • Modernizacje",
  badgeText: "Niemiecka precyzja (Normy VDE)",
  descriptionSub:
    "Gwarantuję porządek w rozdzielnicy i najwyższe standardy bezpieczeństwa. Twój dom zasługuje na instalację, o którą nie będziesz musiał się martwić przez lata.",
  ctaText: "Darmowa wycena",
  ctaSubText: "Bez zobowiązań • Odpowiedź w 24h",
};
