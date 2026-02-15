"use client";

import Link from "next/link";
import type { FooterContactItemProps } from "./types";

/**
 * FooterContactItem
 *
 * Molecule that combines an icon and a link with text.
 * Used for contact links such as phone, email, etc.
 *
 * Combines atom components: Icon + Text + Link.
 */
export const FooterContactItem = ({
  href,
  icon: Icon,
  children,
}: FooterContactItemProps) => {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition"
    >
      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      {children}
    </Link>
  );
}