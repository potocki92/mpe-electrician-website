"use client";

import { ArrowRight } from "lucide-react";

interface HeroButtonProps {
  /** Text displayed inside the button */
  label: string;
  /** Click handler function */
  onClick: () => void;
}

/**
 * Styled hero CTA button with arrow icon.
 *
 * Pure UI component (atom), reusable anywhere.
 *
 * @example
 * <HeroButton label="Skontaktuj się" onClick={handleClick} />
 */
export const HeroButton = ({ label, onClick }: HeroButtonProps) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="group relative w-full sm:w-auto h-14 sm:h-16 px-8 text-base sm:text-lg font-bold
      bg-yellow-500 text-black hover:bg-yellow-400 rounded-xl transition-all
      shadow-[0_0_20px_-5px_rgba(234,179,8,0.4)]
      hover:shadow-[0_0_30px_-5px_rgba(234,179,8,0.6)]
      active:scale-[0.98]"
  >
    <span className="flex items-center justify-center gap-3">
      {label}
      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
    </span>
  </button>
);