"use client";

import type { FooterSectionProps } from "./types";

/**
 * FooterSection
 *
 * Molecule for footer section wrapper.
 * Renders a section title and children.
 *
 * Can contain any number of child molecules or atoms.
 */
export const FooterSection = ({ title, children }: FooterSectionProps) => {
  return (
    <section>
      <h3 className="mb-4 text-sm font-semibold tracking-wide uppercase">
        {title}
      </h3>
      {children}
    </section>
  );
}