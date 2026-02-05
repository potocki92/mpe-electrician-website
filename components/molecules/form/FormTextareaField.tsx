"use client";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { cn } from "@/lib/utils";
import { InputLabel } from "@/components/atoms/form/InputLabel";
import { FormTextarea } from "@/components/atoms/form/Textarea";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";

interface FormTextareaFieldProps {
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  className?: string;
}

export const FormTextareaField = ({
  label,
  placeholder,
  registration,
  error,
  className,
}: FormTextareaFieldProps) => {
  return (
    <div className={cn("w-full flex flex-col gap-1.5", className)}>
      <InputLabel htmlFor={registration.name}>{label}</InputLabel>
      <FormTextarea
        id={registration.name}
        {...registration}
        placeholder={placeholder}
      />
      {error && <ErrorMessage errorMessage={error} />}
    </div>
  );
};
