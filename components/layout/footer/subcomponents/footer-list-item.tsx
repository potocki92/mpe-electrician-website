import { FooterListItemProps } from "../footer.types";

/**
 * FooterListItem Component
 *
 * A reusable list item for footer sections.
 * Applies consistent styling for typography, borders, and hover effects.
 *
 * Features:
 * - Small text size with muted foreground color.
 * - Left border appears on hover with smooth transition.
 * - Ideal for use inside footer sections or lists.
 *
 * Example usage:
 * ```tsx
 * <ul>
 *   <FooterListItem>Home</FooterListItem>
 *   <FooterListItem>Services</FooterListItem>
 * </ul>
 * ```
 *
 * @returns JSX element representing a styled footer list item
 */
export const FooterListItem = ({ children }: FooterListItemProps) => (
  <li className="text-sm text-muted-foreground border-l-2 border-transparent hover:border-primary/40 hover:pl-2 transition-all">
    {children}
  </li>
);
