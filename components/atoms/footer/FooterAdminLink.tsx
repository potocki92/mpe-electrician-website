"use client";

import Link from "next/link";
import type { FooterAdminLinkProps } from "./types";

/**
 * Atomic link primitive used in the footer.
 *
 * No icons.
 * No layout.
 * No additional markup.
 */
export const FooterAdminLink = ({
  href,
  children,
  className = "",
}: FooterAdminLinkProps) => {
  return (
    <Link
      href={href}
      rel="nofollow"
      className={`text-[10px] uppercase tracking-widest text-muted-foreground/40 hover:text-primary transition-colors ${className}`}
    >
      {children}
    </Link>
  );
}