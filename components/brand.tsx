"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandProps {
  className?: string;
}

export const Brand = ({ className }: BrandProps) => {
  return (
    <div
      className={cn(
        "cursor-pointer group relative flex items-center gap-3 select-none",
        className,
      )}
    >
      <div className="relative flex items-center justify-center">
        <div
          className="absolute inset-0 -z-10 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 bg-primary"
          aria-hidden="true"
        />
        <Image
          src="/images/brand.png"
          alt="MPE Logo"
          width={32}
          height={32}
          className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex items-center gap-2.5">
        <div
          className="h-8 w-[1.5px] bg-primary/30 group-hover:bg-primary/60 transition-colors"
          aria-hidden="true"
        />

        <div className="flex flex-col justify-center leading-none tracking-tight">
          <span className="text-[10px] font-bold uppercase text-muted-foreground/90">
            Instalacje
          </span>
          <span className="text-[13px] font-black uppercase text-primary">
            Elektryczne
          </span>
        </div>
      </div>
    </div>
  );
};
