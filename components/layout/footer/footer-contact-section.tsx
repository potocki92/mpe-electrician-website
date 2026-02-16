import { CONTACT_ITEMS } from "./footer.constants";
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
      <div className="space-y-4">
        {CONTACT_ITEMS.map((item, index) => {
          if (!item.value) return null;
          return item.href ? (
            <a
              key={index}
              href={item.href}
              className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition"
            >
              {item.icon}
              {item.value}
            </a>
          ) : (
            <div
              key={index}
              className="flex items-center gap-2.5 text-sm text-muted-foreground"
            >
              {item.icon}
              {item.value}
            </div>
          );
        })}
      </div>
    </FooterSection>
  );
};
