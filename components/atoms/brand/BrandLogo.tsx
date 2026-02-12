"use client";
import Image from "next/image";

import { cn } from "@/lib/utils";

export const BrandLogo = ({ className }: { className?: string }) => (
  <div className={cn("relative flex items-center justify-center", className)}>
    <div
      className="absolute inset-0 -z-10 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 bg-primary"
      aria-hidden="true"
    />
    <Image
      src="/images/brand.png"
      alt="MPE Instalacje elekgryczne Logo"
      width={32}
      height={32}
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
    />
  </div>
);
