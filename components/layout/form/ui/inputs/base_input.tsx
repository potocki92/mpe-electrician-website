/** ui/inputs/base_input.tsx - module in form layout architecture. */
"use client";
import { InputHTMLAttributes, forwardRef } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

import { cn } from "@/lib/utils";
import { HTMLInputType } from "@/types/form-fields";

export interface BaseInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  register?: UseFormRegisterReturn;
  type?: HTMLInputType;
}

export const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>(
  ({ className, register, type = "text", ...props }, ref) => {
    const { inputType, ...rest } = props as any;

    return (
      <input
        {...rest}
        {...register}
        ref={ref}
        type={inputType || type}
        className={cn(
          "w-full rounded-xl border border-white/10 bg-white/5 p-3 pl-10 text-base text-white outline-none transition-all",
          "focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50",
          "placeholder:text-xs",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "scheme-dark",
          className,
        )}
      />
    );
  },
);

BaseInput.displayName = "BaseInput";
