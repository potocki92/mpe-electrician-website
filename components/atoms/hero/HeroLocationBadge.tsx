"use client";

import { MapPin } from "lucide-react";

interface HeroLocationBadgeProps {
  /** Location text inside the badge */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroLocationBadge atom
 *
 * Renders a small badge with a MapPin icon and text, e.g., city or office location.
 *
 * @example
 * <HeroLocationBadge>Jelenia Góra</HeroLocationBadge>
 */
export const HeroLocationBadge = ({ children, className = "" }: HeroLocationBadgeProps) => (
  <div
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs md:text-sm font-bold uppercase tracking-wider ${className}`}
  >
    <MapPin className="w-3 h-3 md:w-4 md:h-4" />
    {children}
  </div>
);