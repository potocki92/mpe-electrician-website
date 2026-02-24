"use client";

import { cn } from "@/lib/utils";

import type { SectionHeaderProps } from "./types";

export const SectionHeader = ({ children, className }: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "text-center m-12 mt-0 flex flex-col items-center",
        className,
      )}
    >
      {children}
    </div>
  );
};
