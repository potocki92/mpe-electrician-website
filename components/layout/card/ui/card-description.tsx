"use client";

import { cn } from "@/lib/utils";

import { CardDescriptionProps } from "../types";

/**
 * Pure visual card description component.
 */
export const CardDescription = ({
  children,
  className,
}: CardDescriptionProps) => (
  <p className={cn("text-sm leading-relaxed", className)}>
    {children}
  </p>
);
