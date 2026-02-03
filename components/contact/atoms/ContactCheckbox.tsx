import { ComponentProps } from "react";

export const ContactCheckbox = ({ className, ...props }: ComponentProps<"input">) => (
  <input
    {...props}
    type="checkbox"
    className={`w-4 h-4 rounded border-white/10 bg-white/5 text-yellow-500 
    focus:ring-yellow-500/20 focus:ring-offset-0 cursor-pointer 
    transition-colors ${className}`}
  />
);
