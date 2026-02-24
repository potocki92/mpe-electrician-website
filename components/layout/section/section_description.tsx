"use client";

import type { SectionDescriptionProps } from "./types";

export const SectionDescription = ({ children }: SectionDescriptionProps) => (
  <p className="text-white/40 max-w-xl mx-auto text-sm md:text-base leading-relaxed mt-4">
    {children}
  </p>
);
