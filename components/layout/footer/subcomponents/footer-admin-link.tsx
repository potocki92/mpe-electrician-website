import Link from "next/link";

import { FooterAdminLinkProps } from "../footer.types";

/**
 * FooterAdminLink Component
 *
 * A reusable link component for the admin panel footer.
 * Uses Next.js `Link` for client-side navigation and applies
 * consistent styling for small, uppercase footer links.
 *
 * Features:
 * - Accepts any ReactNode as children (text, icons, or elements).
 * - Adds `rel="nofollow"` for SEO considerations.
 * - Tailwind CSS classes for typography, spacing, and hover effects.
 *
 * Example usage:
 * ```tsx
 * <FooterAdminLink href="/admin/settings">Settings</FooterAdminLink>
 * ```
 *
 * @returns JSX element representing a styled admin footer link
 */
export const FooterAdminLink = ({ href, children }: FooterAdminLinkProps) => (
  <Link
    href={href}
    rel="nofollow"
    className="text-[10px] uppercase tracking-widest text-muted-foreground/40 hover:text-primary transition-colors"
  >
    {children}
  </Link>
);
