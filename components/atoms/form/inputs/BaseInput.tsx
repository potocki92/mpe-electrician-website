"use client";
import { InputHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

export type BaseInputProps = InputHTMLAttributes<HTMLInputElement>;
/**
 * BaseInput
 *
 * Foundational text input component used across the design system.
 *
 * This component:
 * - Wraps native `<input>`
 * - Supports full HTML input API
 * - Forwards ref
 * - Is fully controlled or uncontrolled (consumer decides)
 *
 * Styling:
 * - Tailwind-based
 * - Focus-visible ring
 * - Disabled state
 * - Dark mode friendly
 *
 * Intended to be composed inside higher-level form components
 * such as FormField, InputField, or controlled form wrappers.
 *
 * @component
 *
 * @param className - Additional Tailwind / custom classes
 * @param props - Native input attributes
 *
 * @example
 * <BaseInput
 *   type="email"
 *   placeholder="Enter your email"
 * />
 */
export const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        {...props}
        ref={ref}
        className={cn(
          "w-full rounded-xl border border-white/10 bg-white/5 p-3 text-base text-white outline-none transition-all",
          "focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "placeholder:text-xs",
          "scheme-dark",
          className,
        )}
      />
    );
  },
);

BaseInput.displayName = "BaseInput";
``;
