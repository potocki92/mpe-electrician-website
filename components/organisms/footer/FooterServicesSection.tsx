"use client";

import { FOOTER_LINKS } from "@/constants/footer";
import { FooterSection, FooterServicesList } from "../molecules";
import type { FooterServicesSectionProps } from "./types";

/**
 * FooterServicesSection
 *
 * Organism rendering a full services section in the footer.
 */
export function FooterServicesSection({}: FooterServicesSectionProps) {
  return (
    <FooterSection title="Nasze Usługi">
      <FooterServicesList services={FOOTER_LINKS.services} />
    </FooterSection>
  );
}