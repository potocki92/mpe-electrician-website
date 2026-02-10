"use client"
import { FOOTER_LINKS } from "@/constants/footer";

import { FooterSection } from "../molecules/FooterSection";
import { FooterServicesList } from "../molecules/FooterServicesList";

export function FooterServicesSection() {
  return (
    <FooterSection title="Nasze Usługi">
      <FooterServicesList services={FOOTER_LINKS.services} />
    </FooterSection>
  );
}
