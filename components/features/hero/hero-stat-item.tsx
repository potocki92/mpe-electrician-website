import Image from "next/image";

import { HeroStatItemProps } from "./types";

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
      className={`group relative flex h-full min-w-0 items-center gap-3 px-4 py-4 sm:px-5 @min-[39rem]:flex-col @min-[39rem]:gap-2 @min-[39rem]:px-3 @min-[39rem]:py-5 @min-[39rem]:text-center @min-[60rem]:flex-row @min-[60rem]:gap-4 @min-[60rem]:px-5 @min-[60rem]:text-left hover:bg-amber-400/5 motion-safe:transition-colors ${className}`}
    >
      <div className="shrink-0 rounded-xl group-hover:drop-shadow-[0_0_10px_rgba(250,190,20,0.42)] motion-safe:transition-[translate,filter] motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
        <Image
          width={64}
          height={64}
          className="size-12 sm:size-14 @min-[60rem]:size-16"
          alt=""
          src={icon}
        />
      </div>

      <div className="flex flex-col justify-center min-w-0">
        <span className="text-base @min-[60rem]:text-[17px] font-bold tracking-tight text-white leading-tight text-balance [overflow-wrap:anywhere]">
          {value}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-yellow-400/90 mt-1 leading-relaxed text-balance [overflow-wrap:anywhere]">
          {label}
        </span>
      </div>
    </div>
  );
};