/** ui/inputs/base_chip.tsx - module in form layout architecture. */
"use client";

import React from "react";

import { cn } from "@/lib/utils";

/**
 * ChipOption
 *
 * Single selectable chip option.
 */
export type BaseChipProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    /**
     * Controls visual selected state.
     * Component does not manage state internally.
     */
    selected?: boolean;
  };
/**
 * BaseChip
 *
 * Atomic selectable chip component built on top of a native `<button>`.
 *
 * Designed for:
 * - single or multi-select controls
 * - filters
 * - tag pickers
 * - segmented selections
 *
 * The component is fully controlled from the outside.
 * It does NOT manage selection state internally.
 *
 * Accessibility:
 * - Uses native `button` element
 * - Should be paired with proper ARIA attributes when used in toggle groups
 *
 * @component
 *
 * @param selected - Controls visual selected state (does not manage state internally)
 * @param className - Additional Tailwind / custom classes
 * @param children - Chip content (label, icon, etc.)
 * @param props - Native button attributes
 *
 * @example
 * <BaseChip
 *   selected={isActive}
 *   onClick={() => setActive(true)}
 * >
 *   Premium
 * </BaseChip>
 */
export const BaseChip = ({
  selected,
  className,
  children,
  ...props
}: BaseChipProps) => {
  return (
    <button
      type="button"
      className={cn(
        "cursor-pointer flex items-center justify-center gap-2 p-3 rounded-xl border transition-all duration-200 text-sm font-medium",
        selected
          ? "bg-yellow-500 border-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]"
          : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
