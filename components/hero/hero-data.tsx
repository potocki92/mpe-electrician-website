import { ShieldCheck, CalendarCheck, Shield } from "lucide-react";

export const HERO_STATS = [
  {
    // Użyto ShieldCheck jako odpowiednik ikony tarczy z "ptaszkiem" dla VDE
    icon: <ShieldCheck className="w-10 h-10 text-yellow-500" />,
    value: "100%",
    label: "Precyzja VDE",
  },
  {
    // Użyto CalendarCheck dla doświadczenia
    icon: <CalendarCheck className="w-10 h-10 text-yellow-500" />,
    value: "+2 lata",
    label: "DOŚWIADCZENIA",
  },
  {
    // Użyto Shield jako ogólnej ikony gwarancji bezpieczeństwa
    icon: <Shield className="w-10 h-10 text-yellow-500" />,
    value: "Gwarancja",
    label: "Bezpieczeństwa",
  },
];