"use client";
import { ReactNode } from "react";

export const SectionDescription = ({ children }: { children: ReactNode }) => (
  <p className="text-white/40 max-w-xl mx-auto text-sm md:text-base leading-relaxed mt-4">
    {children}
  </p>
);
