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
    icon: <Phone className="w-4 h-4 shrink-0" />,
    value: FOOTER_LINKS.contact.tel,
    href: FOOTER_LINKS.contact.tel
      ? `tel:${FOOTER_LINKS.contact.tel}`
      : undefined,
  },
  {
    icon: <Mail className="w-4 h-4 shrink-0" />,
    value: FOOTER_LINKS.contact.email,
    href: FOOTER_LINKS.contact.email
      ? `mailto:${FOOTER_LINKS.contact.email}`
      : undefined,
  },
  {
    icon: <MapPin className="w-4 h-4 shrink-0" />,
    value: FOOTER_LINKS.contact.location,
  },
];
