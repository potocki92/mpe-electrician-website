"use client";
import React from "react";

import { cn } from "@/lib/utils";

interface ChipOption {
  label: string;
  value: string;
  icon?: string | React.ReactNode;
}

interface BaseChipsProps {
  options: readonly ChipOption[];
  value?: string;
  onChange: (value: string) => void;
  className?: string;
}

export const BaseChips = ({
  options,
  value,
  onChange,
  className,
}: BaseChipsProps) => {
  return (
    <div className={cn("grid grid-cols-2 gap-2 w-full", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            "cursor-pointer flex items-center justify-center gap-2 p-3 rounded-xl border transition-all duration-200",
            "text-sm font-medium",
            value === option.value
              ? "bg-yellow-500 border-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]"
              : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-white",
          )}
        >
          {option.icon && <span className="text-lg">{option.icon}</span>}
          {option.label}
        </button>
      ))}
    </div>
  );
};
