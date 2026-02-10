"use client";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  children: ReactNode;
  className?: string;
}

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
