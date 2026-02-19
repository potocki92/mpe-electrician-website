import { Phone, Mail, MapPin } from "lucide-react";

export const FOOTER_LINKS = {
  services: [
    "Instalacje elektryczne – Dolny Śląsk",
    "Montaż gniazdek i oświetlenia",
    "Modernizacja rozdzielnic elektrycznych",
    "Pomiary elektryczne i odbiorcze",
  ],
  contact: {
    tel: process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER,
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    location: "Dolny Śląsk • Bolesławiec, Jelenia Góra i okolice",
  },
};

export const CONTACT_ITEMS = [
  {
    icon: Phone,
    value: FOOTER_LINKS.contact.tel,
    href: FOOTER_LINKS.contact.tel,
  },
  {
    icon: Mail,
    value: FOOTER_LINKS.contact.email,
    href: FOOTER_LINKS.contact.email,
  },
  {
    icon: MapPin,
    value: FOOTER_LINKS.contact.location,
    href: undefined,
  },
];
