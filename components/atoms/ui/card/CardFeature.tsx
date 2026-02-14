"use client";

import { CardFeatureProps } from "./types";
import { cn } from "@/lib/utils";

/**
 * CardFeature
 *
 * Represents a feature/tag inside a card (e.g., Services features)
 */
export const CardFeature = ({ children, className }: CardFeatureProps) => (
  <span
    className={cn(
      "text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border",
      className
    )}
  >
    {children}
  </span>
);