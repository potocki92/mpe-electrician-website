"use client";
import { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface StepContentProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}
export const StepContent = ({ children, className }: StepContentProps) => (
  <div
    className={cn(
      "flex flex-col overflow-hidden transition-all duration-500 ease-in-out",
      className,
    )}
  >
    {children}
  </div>
);
