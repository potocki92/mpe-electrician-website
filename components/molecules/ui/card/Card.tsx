"use client";

import { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Generic visual Card container.
 * Contains only structural styling.
 * No selection or animation logic.
 */
interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => (
  <div
    className={cn(
      "h-full rounded-2xl border backdrop-blur-xl transition-all duration-500",
      className
    )}
  >
    {children}
  </div>
);
