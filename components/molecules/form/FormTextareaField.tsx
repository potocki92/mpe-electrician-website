"use client";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Form } from "@/components/molecules/form";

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
      <Form.InputLabel>{label}</Form.InputLabel>
      <Form.Textarea {...registration} placeholder={placeholder} />
      {error && <Form.ErrorMessage errorMessage={error} />}
    </div>
  );
};
