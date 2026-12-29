"use client";
import { cn } from "@/lib/utils";

type SelectListProps = {
  children: React.ReactNode;
  className?: string;
};

export const SelectList = ({ children, className }: SelectListProps) => (
  <div className={cn("space-y-1", className)}>{children}</div>
);
