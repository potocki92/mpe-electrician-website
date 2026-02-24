"use client";

import type { SectionBodyProps } from "./types";

export const SectionBody = ({ children, className }: SectionBodyProps) => {
  return <div className={className}>{children}</div>;
};
