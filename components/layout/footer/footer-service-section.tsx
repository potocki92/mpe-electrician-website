"use client";

import { FOOTER_LINKS } from "./footer.constants";
import { FooterListItem } from "./subcomponents/footer-list-item";
import { FooterSection } from "./subcomponents/footer-section";

/**
 * FooterServicesSection Component
 *
 * Renders the "Nasze Usługi" (Our Services) section in the footer.
 * Dynamically maps over the `services` array from `FOOTER_LINKS` and displays
 * each service as a styled list item.
 *
 * Features:
 * - Uses `FooterSection` to wrap the content with a section title.
 * - Each service is rendered using `FooterListItem` for consistent styling.
 * - Tailwind CSS handles spacing and typography.
 *
 * Example usage:
 * ```tsx
 * <FooterServicesSection />
 * ```
 *
 * @returns JSX element representing the services section of the footer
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
