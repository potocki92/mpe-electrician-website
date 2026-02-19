import { CONTACT_ITEMS } from "./footer.constants";
import { ContactItem } from "./subcomponents/footer-contact-item";
import { FooterSection } from "./subcomponents/footer-section";

/**
 * FooterContactSection Component
 *
 * Renders the "Kontakt" (Contact) section in the footer.
 * Dynamically maps over the `CONTACT_ITEMS` array and displays each contact item
 * with its corresponding icon and clickable link if available.
 *
 * Features:
 * - Supports telephone numbers, email addresses, and location info.
 * - Uses Tailwind CSS for spacing, typography, hover, and transition effects.
 * - Skips any contact item without a `value`.
 * - Renders an `<a>` element if `href` exists, otherwise a `<div>`.
 *
 * Example usage:
 * ```tsx
 * <FooterContactSection />
 * ```
 *
 * @returns JSX element representing the footer contact section
 */
export const FooterContactSection = () => {
  return (
    <FooterSection title="Kontakt">
      <address className="space-y-2 not-italic">
        {CONTACT_ITEMS.map((item, index) => {
          if (!item.value) return null;
          return (
            <ContactItem key={index} href={item.href} icon={item.icon}>
              {item.value}
            </ContactItem>
          );
        })}
      </address>
    </FooterSection>
  );
};
