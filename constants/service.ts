import { SectionHeaderContent } from "@/types/types";

interface PackagesProps {
  title: string;
  desc: string;
  icon: string;
  features: string[];
}
export const PACKAGES: PackagesProps[] = [
  {
    title: "Mieszkania",
    desc: "Modernizacja i standard deweloperski. Dopasujemy instalację pod Twój projekt kuchni i oświetlenia, bez zbędnego kucia.",
    icon: "images/services/mieszkania.png",
    features: [
      "Standard deweloperski",
      "Kuchnie i łazienki",
      "Oświetlenie LED",
    ],
  },
  {
    title: "Domy Jednorodzinne",
    desc: "Inteligentne i bezpieczne domy. Od przyłącza i rozdzielnicy po systemy smart home i zasilanie awaryjne.",
    icon: "images/services/domy_jednorodzinne.png",
    features: ["Rozdzielnice", "Monitoring i Smart", "Przyłącza"],
  },
  {
    title: "Przemysł i Biura",
    desc: "Niezawodność i wydajność. Instalacje dedykowane dla biznesu, serwerowni i hal, gdzie liczy się ciągłość pracy.",
    icon: "images/services/przemysl_i_biura.png",
    features: ["Sieci LAN/Wi-Fi", "Pomiary okresowe", "Oświetlenie awaryjne"],
  },
];
export const SERVICE_CONTENT: SectionHeaderContent = {
  badge: "Cennik",
  title: "Cennik",
  highlightedWord: "Usług",
  description:
    "Drobne prace wyceniamy jednostkowo. Instalacje kompleksowe zawsze wyceniamy indywidualnie.",
};
