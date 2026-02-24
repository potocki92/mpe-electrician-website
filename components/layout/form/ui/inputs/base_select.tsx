/** ui/inputs/base_select.tsx - module in form layout architecture. */
"use client";
import React from "react";

import { cn } from "@/lib/utils";

export interface BaseSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options?: readonly { label: string; value: string }[];
}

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
