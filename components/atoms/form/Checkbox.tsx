import { ComponentProps, forwardRef } from "react";

// Używamy forwardRef, aby register z RHF mógł kontrolować input
export const Checkbox = forwardRef<HTMLInputElement, ComponentProps<"input">>(
  ({ className, ...props }, ref) => (
    <input
      {...props}
      ref={ref}
      type="checkbox"
      className={`w-4 h-4 rounded border-white/10 bg-white/5 text-yellow-500 
      focus:ring-yellow-500/20 focus:ring-offset-0 cursor-pointer 
      transition-colors ${className}`}
    />
  )
);

Checkbox.displayName = "Checkbox";
