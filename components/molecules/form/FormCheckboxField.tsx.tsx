"use client";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/atoms/form/Checkbox";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";

interface FormCheckboxFieldProps {
  id: string;
  label: React.ReactNode;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  className?: string;
}

export const FormCheckboxField = ({
  id,
  label,
  registration,
  error,
  className,
}: FormCheckboxFieldProps) => {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-start gap-3 group">
        <div className="relative flex items-center h-5">
          <Checkbox id={id} {...registration} />
        </div>
        <label
          htmlFor={id}
          className="text-xs text-muted-foreground leading-tight cursor-pointer select-none"
        >
          {label}
        </label>
      </div>
      {error && <ErrorMessage errorMessage={error} />}
    </div>
  );
};
