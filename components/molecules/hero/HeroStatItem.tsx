"use client";

import Image from "next/image";

interface HeroStatItemProps {
  /** Icon image URL/path */
  icon: string;
  /** Main value displayed (e.g., "24/7") */
  value: string;
  /** Label displayed under the value */
  label: string;
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroStatItem molecule / block
 *
 * Renders a single statistic item with:
 * - Icon (Next.js Image)
 * - Main value
 * - Label text
 * - Hover effect
 *
 * @example
 * <HeroStatItem
 *   icon="/icons/electric.svg"
 *   value="24/7"
 *   label="Dostępność"
 *   className="rounded-lg"
 * />
 */
export const HeroStatItem = ({ icon, value, label, className = "" }: HeroStatItemProps) => {
  return (
    <div
      className={`flex items-center justify-start gap-4 px-6 py-5 group hover:bg-white/2 transition-colors h-full ${className}`}
    >
      <div className="shrink-0 rounded-xl text-yellow-500 group-hover:scale-110 transition-transform duration-300">
        <Image
          width={64}
          height={64}
          className="stroke-[1.5]"
          alt={value}
          src={icon}
        />
      </div>

      <div className="flex flex-col justify-center min-w-0">
        <span className="text-[17px] font-bold tracking-tight text-white leading-tight truncate">
          {value}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-widest text-yellow-500/80 mt-1 italic whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  );
};