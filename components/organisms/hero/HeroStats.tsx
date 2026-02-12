"use client";

import { HERO_STATS } from "@/constants/hero";
import { HeroStatItem } from "@/components/molecules/hero";

interface HeroStatsProps {
  /** Optional Tailwind class overrides for stats container */
  className?: string;
}

/**
 * HeroStats organism
 *
 * Renders a set of HeroStatItem components in a responsive grid,
 * with a semi-transparent backdrop, rounded corners, and hover effects.
 *
 * Composed of:
 * - Grid container
 * - HeroStatItem for each statistic
 * - Linear highlight line for visual effect
 *
 * @example
 * <HeroStats className="mt-10" />
 */
export const HeroStats = ({ className = "" }: HeroStatsProps) => {
  return (
    <div
      className={`relative mt-20 w-full max-w-5xl md:mx-auto rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden ${className}`}
    >
      {/* Decorative highlight line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-linear-to-r from-transparent via-yellow-500 to-transparent opacity-50 shadow-[0_0_15px_rgba(234,179,8,0.8)]" />

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
        {HERO_STATS.map((stat, idx) => (
          <HeroStatItem
            key={idx}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
          />
        ))}
      </div>
    </div>
  );
};