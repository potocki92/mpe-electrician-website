import Link from "next/link";

import { FooterAdminLinkProps } from "../footer.types";

/**
 * Komponent `FooterAdminLink`.
 *
 * Reużywalny link przeznaczony dla sekcji administracyjnej w stopce.
 * Wykorzystuje `next/link` i stosuje ujednolicone style typograficzne.
 *
 * @returns Element JSX reprezentujący stylowany link administracyjny w stopce.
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
