"use client";
import { InputHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

export interface BaseInputProps extends InputHTMLAttributes<HTMLInputElement> {}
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
