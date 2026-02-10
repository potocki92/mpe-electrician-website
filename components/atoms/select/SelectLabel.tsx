"use client";
import { cn } from "@/lib/utils";

export const SelectLabel = ({
  icon,
  children,
  className,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => (
  <p
    className={cn(
      "px-3 py-2 text-[9px] uppercase font-black tracking-widest flex items-center gap-2",
      className,
    )}
  >
    {icon} {children}
  </p>
);
