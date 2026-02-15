"use client";

import type { FooterContainerProps } from "./types";

/**
 * Atomic layout container for footer sections.
 *
 * Provides structural styling only.
 */
export const FooterContainer = ({
  children,
  className = "",
}: FooterContainerProps) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
}