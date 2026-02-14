"use client";

import { CardTitleProps } from "./types";
import { cn } from "@/lib/utils";

/**
 * CardTitle
 *
 * Styled heading for card components.
 */
export const CardTitle = ({ children, className }: CardTitleProps) => (
  <h3 className={cn("text-xl font-bold tracking-tight leading-tight", className)}>
    {children}
  </h3>
);