/**
 * HeroLocationBadge atom
 *
 * Renders a small badge with a MapPin icon and text, e.g., city or office location.
 *
 * @example
 * <HeroLocationBadge>Jelenia Góra</HeroLocationBadge>
 */
export const HeroLocationBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/50 backdrop-blur-xl border border-white/10 text-white text-xs font-bold uppercase tracking-[0.15em]">
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
    </span>
    {children}
  </div>
);