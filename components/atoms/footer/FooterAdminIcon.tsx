"use client";

import type { FooterAdminIconProps } from "./types";

/**
 * Atomic icon wrapper for footer usage.
 *
 * Accepts a Lucide icon component.
 * No layout responsibility.
 */
export const FooterAdminIcon = ({
  icon: Icon,
  className = "",
}: FooterAdminIconProps) => {
  return (
    <Icon
      className={`h-3 w-3 ${className}`}
      aria-hidden="true"
    />
  );
}