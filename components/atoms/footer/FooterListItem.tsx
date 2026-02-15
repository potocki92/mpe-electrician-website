"use client";

import type { FooterListItemProps } from "./types";

/**
 * Atomic list item primitive for footer navigation.
 *
 * Contains no links or logic.
 */
export const FooterListItem = ({
  children,
  className = "",
}: FooterListItemProps) => {
  return (
    <li
      className={`text-sm text-muted-foreground ${className}`}
    >
      {children}
    </li>
  );
}