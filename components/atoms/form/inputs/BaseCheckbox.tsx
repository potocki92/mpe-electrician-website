"use client";
import { ComponentProps, forwardRef } from "react";
/**
 * BaseCheckbox
 *
 * Base checkbox input component.
 * Keeps native checkbox behavior with custom styling.
 */
export const BaseCheckbox = forwardRef<
  HTMLInputElement,
  ComponentProps<"input">
>(({ className, ...props }, ref) => (
  <input
    {...props}
    ref={ref}
    type="checkbox"
    className={`w-4 h-4 rounded border-white/10 bg-white/5 text-yellow-500 
      focus:ring-yellow-500/20 focus:ring-offset-0 cursor-pointer 
      transition-colors ${className}`}
  />
));

BaseCheckbox.displayName = "BaseCheckbox";
