"use client";
import { HERO_STATS } from "./hero-data";

export function HeroStats() {
  return (
    <div className="relative mt-20 w-full max-w-5xl mx-auto rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50 shadow-[0_0_15px_rgba(234,179,8,0.8)]" />

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 py-5">
        {HERO_STATS.map((stat, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center gap-4 px-8 py-4 md:py-2"
          >
            <div className="flex-shrink-0">{stat.icon}</div>
            <div className="text-left">
              <div className="text-2xl font-bold text-yellow-500 leading-none mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-white/60 font-medium whitespace-nowrap">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
