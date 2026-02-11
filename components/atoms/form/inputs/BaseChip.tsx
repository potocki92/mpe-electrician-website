"use client";

import React from "react";

import { cn } from "@/lib/utils";

interface ChipButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export const BaseChip = ({
  selected,
  className,
  children,
  ...props
}: ChipButtonProps) => {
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
