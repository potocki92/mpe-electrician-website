"use client";
import { ComponentProps, forwardRef } from "react";

import { cn } from "@/lib/utils";
/**
 * BaseRadio
 *
 * Base radio input component.
 * Provides custom styling while keeping native semantics.
 */
export const BaseRadio = forwardRef<HTMLInputElement, ComponentProps<"input">>(
  ({ className, ...props }, ref) => (
    <input
      {...props}
      ref={ref}
      type="radio"
      className={cn(
        "relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-white/10 bg-white/5 transition-all duration-200",
        "checked:border-yellow-500 checked:bg-yellow-500",
        "after:absolute after:inset-0 after:m-auto after:h-2 after:w-2 after:rounded-full after:bg-black after:content-[''] after:opacity-0 checked:after:opacity-100",
        "focus:ring-2 focus:ring-yellow-500/40",
        className,
      )}
    />
  ),
);

BaseRadio.displayName = "BaseRadio";
