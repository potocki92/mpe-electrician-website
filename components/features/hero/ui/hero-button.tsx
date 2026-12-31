import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { HeroButtonProps } from "../types";

/**
 * Styled hero CTA button with arrow icon.
 *
 * Pure UI component (atom), reusable anywhere.
 *
 * @example
 * <HeroButton label="Skontaktuj się" onClick={handleClick} />
 */
export const HeroButton = ({ label, onClick, className }: HeroButtonProps) => (
  <button
    onClick={onClick}
    className={cn(
      "cursor-pointer group relative flex h-12 sm:h-16 items-center justify-center gap-2 sm:gap-4 overflow-hidden rounded-lg sm:rounded-xl px-6 sm:px-10",
      "bg-yellow-500 text-zinc-950 motion-safe:transition-[background-color,box-shadow,translate,scale] motion-safe:duration-300",
      "shadow-sm hover:shadow-[0_8px_28px_rgba(234,179,8,0.24)] hover:bg-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400",
      "motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98]",
      "w-full sm:w-auto",
      className
    )}
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent motion-safe:block motion-safe:group-hover:translate-x-full motion-safe:group-hover:transition-transform motion-safe:group-hover:duration-700" />
    
    <span className={cn(
      "relative flex items-center gap-2 sm:gap-3 font-extrabold uppercase",
      "text-[13px] sm:text-lg tracking-wider sm:tracking-widest"
    )}>
      {label}
      <ArrowRight 
        className="w-4 h-4 sm:w-5 sm:h-5 motion-safe:transition-transform duration-300 motion-safe:group-hover:translate-x-1.5" 
        strokeWidth={3} 
      />
    </span>
    <div className="absolute bottom-0 left-0 h-0.5 sm:h-0.75 w-full bg-black/10" />
  </button>
);