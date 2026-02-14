"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
}

/**
 * Card
 *
 * Generic reusable Card component.
 * Can wrap CardTitle, CardDescription, CardIcon, CardFeature etc.
 */
export const Card = ({ children, isSelected, onClick, className }: CardProps) => {
  return (
    <article
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer p-6 rounded-2xl transition-all duration-500 overflow-hidden border backdrop-blur-sm",
        isSelected
          ? "bg-yellow-500/10 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.15)]"
          : "bg-white/3 border-white/5 hover:border-white/20 hover:bg-white/5",
        className
      )}
    >
      {isSelected && (
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-yellow-500/20 blur-3xl rounded-full" />
      )}
      {children}
    </article>
  );
};