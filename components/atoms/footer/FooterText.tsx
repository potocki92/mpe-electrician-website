"use client";

import type { FooterTextProps } from "./types";

/**
 * Atomic text primitive used in the footer.
 *
 * This component is strictly presentational.
 * It only renders styled text.
 */
export const FooterText = ({ children, className = "" }: FooterTextProps) => {
  return (
    <span
      className={`text-sm text-muted-foreground ${className}`}
    >
      {children}
    </span>
  );
}