import { FooterContactItemProps } from "../footer.types";

/**
 * ContactItem Component
 *
 * Renders a single footer contact item with an icon and clickable link/text.
 * Ideal for phone numbers, emails, or other contact info.
 *
 * Example:
 * ```tsx
 * <ContactItem href="tel:+48123456789" icon={Phone}>
 *   +48 123 456 789
 * </ContactItem>
 * ```
 */
export const ContactItem = ({
  href,
  icon: Icon,
  children,
}: FooterContactItemProps) => (
  <a
    href={href}
    className="flex items-center gap-2 text-sm hover:text-primary transition"
  >
    <Icon className="h-4 w-4 shrink-0" />
    {children}
  </a>
);
