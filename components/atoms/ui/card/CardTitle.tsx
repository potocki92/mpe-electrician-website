"use client";

import { cn } from "@/lib/utils";

import { CardTitleProps } from "./types";

/**
 * Pure visual card title atom.
 */
export const CardTitle = ({ children, className }: CardTitleProps) => (
  <h3
    className={cn("text-xl font-bold tracking-tight leading-tight", className)}
  >
    {children}
  </h3>
);
