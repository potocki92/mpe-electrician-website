import { ArrowRight } from "lucide-react";

import { HeroButtonProps } from "@/components/molecules/hero/types";
import { cn } from "@/lib/utils";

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
      "bg-yellow-500 text-zinc-950 transition-all duration-300",
      "shadow-sm hover:shadow-lg hover:bg-yellow-400",
      "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
      "w-full sm:w-auto",
      className
    )}
  >
    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    
    <span className={cn(
      "relative flex items-center gap-2 sm:gap-3 font-extrabold uppercase",
      "text-[13px] sm:text-lg tracking-wider sm:tracking-widest"
    )}>
      {label}
      <ArrowRight 
        className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1.5" 
        strokeWidth={3} 
      />
    </span>
    <div className="absolute bottom-0 left-0 h-[2px] sm:h-[3px] w-full bg-black/10" />
  </button>
);