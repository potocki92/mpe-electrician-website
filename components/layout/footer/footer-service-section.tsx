"use client";

import { FOOTER_LINKS } from "./footer.constants";
import { FooterListItem } from "./subcomponents/footer-list-item";
import { FooterSection } from "./subcomponents/footer-section";

/**
 * Komponent `FooterServicesSection`.
 *
 * Sekcja usług stopki. Renderuje listę nazw usług na podstawie
 * danych z `FOOTER_LINKS.services`.
 *
 * Funkcje:
 * - korzysta z `FooterSection` jako wspólnego kontenera sekcji,
 * - renderuje każdą usługę przez `FooterListItem`,
 * - zapewnia spójny styl i odstępy w obrębie listy.
 *
 * @returns Element JSX reprezentujący sekcję usług w stopce.
 */
export const FooterServicesSection = () => {
  return (
    <FooterSection title="Nasze Usługi">
      <ul className="space-y-3">
        {FOOTER_LINKS.services.map((service) => (
          <FooterListItem key={service}>{service}</FooterListItem>
        ))}
      </ul>
    </FooterSection>
  );
};
