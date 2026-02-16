import { FooterSectionProps } from "../footer.types";

/**
 * FooterSection Component
 *
 * A reusable wrapper for footer content that includes a section title
 * and any child content (links, lists, or contact items).
 *
 * Features:
 * - Displays a section heading with consistent typography and spacing.
 * - Accepts any ReactNode as children.
 * - Ideal for grouping footer links, contact info, or services.
 *
 * Example usage:
 * ```tsx
 * <FooterSection title="Services">
 *   <ul>
 *     <FooterListItem>Electric Installations</FooterListItem>
 *     <FooterListItem>Lighting Installation</FooterListItem>
 *   </ul>
 * </FooterSection>
 * ```
 *
 * @returns JSX element representing a footer section
 */
export const FooterSection = ({ title, children }: FooterSectionProps) => (
  <section>
    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">
      {title}
    </h3>
    {children}
  </section>
);
