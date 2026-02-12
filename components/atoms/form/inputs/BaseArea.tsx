"use client";
import { forwardRef, TextareaHTMLAttributes } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export interface BaseAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  register?: UseFormRegisterReturn;
}

export const BaseArea = forwardRef<HTMLTextAreaElement, BaseAreaProps>(
  ({ className, register, ...props }, ref) => {
    return (
      <Textarea
        ref={ref}
        {...props}
        {...register}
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
  },
);

BaseArea.displayName = "BaseArea";
