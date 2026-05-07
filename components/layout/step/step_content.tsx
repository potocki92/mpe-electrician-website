"use client";

import { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Propsy kontenera treści aktywnego kroku.
 */
interface StepContentProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

/**
 * Wrapper treści kroku z animowanym layoutem.
 */
export const StepContent = ({ children, className }: StepContentProps) => (
  <div
    className={cn(
      "flex flex-col overflow-x-hidden transition-all duration-500 ease-in-out",
      className,
    )}
  >
    {children}
  </div>
);
