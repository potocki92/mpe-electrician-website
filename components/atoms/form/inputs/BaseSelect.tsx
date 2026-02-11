"use client";
import React from "react";

import { cn } from "@/lib/utils";

/**
 * BaseSelect
 *
 * Base select input component.
 * Supports options passed via props or as children.
 */
export interface BaseSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** List of selectable options */
  options?: readonly { label: string; value: string }[];
}
/**
 * BaseSelect
 *
 * Foundational select component built on native `<select>`.
 *
 * Supports two configuration modes:
 * 1. `options` prop (recommended)
 * 2. Manual `<option>` children
 *
 * The component is fully controlled from the outside.
 * It forwards ref and supports full native select attributes.
 *
 * Styling:
 * - Tailwind-based
 * - Custom focus ring
 * - Dark mode friendly
 * - appearance-none for custom dropdown styling
 *
 * Accessibility:
 * - Uses native `<select>`
 * - Should be paired with a proper `<label>`
 *
 * @component
 *
 * @param options - Optional list of selectable options
 * @param className - Additional Tailwind / custom classes
 * @param children - Optional custom option elements
 * @param props - Native select attributes
 *
 * @example
 * <BaseSelect
 *   options={[
 *     { label: "Poland", value: "pl" },
 *     { label: "Germany", value: "de" },
 *   ]}
 * />
 */
export const BaseSelect = React.forwardRef<HTMLSelectElement, BaseSelectProps>(
  ({ className, options = [], children, ...props }, ref) => {
    return (
      <select
        {...props}
        ref={ref}
        className={cn(
          "w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none transition-all",
          "focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50",
          "appearance-none cursor-pointer", // appearance-none pozwala na własną ikonkę strzałki
          className,
        )}
      >
        {/* Pozwalamy na przekazanie opcji przez props lub jako children (flexibility) */}
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-zinc-900 text-white"
          >
            {opt.label}
          </option>
        ))}
        {children}
      </select>
    );
  },
);

BaseSelect.displayName = "BaseSelect";
