"use client";

import { FOOTER_LINKS } from "./footer.constants";
import { FooterSection, FooterListItem } from "./subcomponents";

/**
 * FooterServicesSection
 * * Teraz jest to prosty komponent wewnątrz folderu stopki.
 * Pobiera dane z lokalnych stałych i używa subkomponentów.
 */
export const FooterServicesSection = () => {
  return (
    <FooterSection title="Nasze Usługi">
      <ul className="space-y-3">
        {FOOTER_LINKS.services.map((service) => (
          <FooterListItem key={service}>
            {service}
          </FooterListItem>
        ))}
      </ul>
    </FooterSection>
  );
};
