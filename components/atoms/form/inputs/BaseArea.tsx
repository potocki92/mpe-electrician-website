"use client";
import { ComponentProps } from "react";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
/**
 * BaseArea
 *
 * Textarea input component.
 * Used for multi-line text content.
 */
export const BaseArea = ({
  className,
  ...props
}: ComponentProps<typeof Textarea>) => (
  <Textarea
    {...props}
    className={cn(
      "w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none transition-all",
      "focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "resize-none min-h-50 md:min-h-37.5",
      "break-all whitespace-pre-wrap overflow-wrap-anywhere",
      "placeholder:text-white/30 placeholder:font-light placeholder:text-xs",
      className,
    )}
  />
);
