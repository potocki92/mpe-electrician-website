"use client"
import { MapPin } from "lucide-react";

export const HeroLocationBadge = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs md:text-sm font-bold uppercase tracking-wider">
    <MapPin className="w-3 h-3 md:w-4 md:h-4" />
    {children}
  </div>
);
