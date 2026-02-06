"use client";
import { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/atoms/form/Checkbox";

interface FormCheckboxFieldProps {
  id: string;
  label?: string | React.ReactNode;
  registration: UseFormRegisterReturn;
  className?: string;
}

export const FormCheckboxField = ({
  id,
  label,
  registration,
  className,
}: FormCheckboxFieldProps) => {
  return (
    <div className={cn("group flex items-start gap-3 py-1", className)}>
      <div className="flex h-5 items-center">
        <Checkbox
          id={id}
          {...registration}
          className="transition-all duration-200 focus-visible:ring-yellow-500/20"
        />
      </div>
      {label && (
        <label
          htmlFor={id}
          className="cursor-pointer select-none text-sm leading-tight text-zinc-400 transition-colors group-hover:text-zinc-200"
        >
          {label}
        </label>
      )}
    </div>
  );
};
