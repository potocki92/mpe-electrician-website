import { Clock } from "lucide-react";

interface HeroSubLabelProps {
  /** Text shown below the CTA button */
  text: string;
}

/**
 * Small subtext displayed under a CTA button.
 *
 * Pure UI component (atom), reusable anywhere.
 *
 * @example
 * <HeroSubLabel text="Darmowa wycena w 24h" />
 */
export const HeroSubLabel = ({ text }: HeroSubLabelProps) => (
  <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 pl-2 text-zinc-400 transition-colors hover:text-zinc-300">
    <Clock className="w-4 h-4 text-yellow-500/80" />
    <p className="text-xs font-medium leading-snug tracking-wide">
      {text}
    </p>
  </div>
);