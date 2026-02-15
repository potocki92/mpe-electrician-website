"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { FOOTER_LINKS } from "@/constants/footer";

import { FooterIconText } from "../atoms/FooterIconText";
import { FooterContactItem, FooterSection } from "../molecules";
import type { FooterContactSectionProps } from "./types";

/**
 * FooterContactSection
 *
 * Organism rendering full contact section with phone, email, and location.
 */
export function FooterContactSection({}: FooterContactSectionProps) {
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