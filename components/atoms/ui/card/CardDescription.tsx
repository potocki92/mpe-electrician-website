"use client";

import { CardDescriptionProps } from "./types";
import { cn } from "@/lib/utils";

/**
 * CardDescription
 *
 * Paragraph text for card components.
 */
export const CardDescription = ({ children, className }: CardDescriptionProps) => (
  <p className={cn("text-white/50 leading-relaxed text-sm", className)}>
    {children}
  </p>
);