import { Phone, Mail, MapPin } from "lucide-react";

export const FOOTER_LINKS = {
  services: [
    "Nowe instalacje i układanie przewodów",
    "Montaż gniazdek i łączników",
    "Montaż i wymiana oświetlenia",
    "Modernizacja instalacji w domu i mieszkaniu",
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
