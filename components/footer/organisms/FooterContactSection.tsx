"use client"
import { Phone, Mail, MapPin } from "lucide-react";

import { FOOTER_LINKS } from "@/constants/footer";

import { FooterIconText } from "../atoms/FooterIconText";
import { FooterContactItem } from "../molecules/FooterContactItem";
import { FooterSection } from "../molecules/FooterSection";

export function FooterContactSection() {
  const { tel, email, location } = FOOTER_LINKS.contact;

  return (
    <FooterSection title="Kontakt">
      <div className="space-y-4">
        <FooterContactItem href={`tel:${tel}`} icon={Phone}>
          {tel}
        </FooterContactItem>

        <FooterContactItem href={`mailto:${email}`} icon={Mail}>
          {email}
        </FooterContactItem>

        <FooterIconText icon={MapPin}>{location}</FooterIconText>
      </div>
    </FooterSection>
  );
}
