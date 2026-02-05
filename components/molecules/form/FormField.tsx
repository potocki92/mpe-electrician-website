import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { InputLabel } from "@/components/atoms/form/InputLabel";
import { FormInput } from "@/components/atoms/form/Input";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";
import { cn } from "@/lib/utils";
interface FormFieldProps {
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  className?: string;
}

export const FormField = ({
  label,
  placeholder,
  type = "text",
  autoComplete,
  registration,
  error,
  className,
}: FormFieldProps) => {
  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      <InputLabel htmlFor={registration.name}>{label}</InputLabel>
      <FormInput
        id={registration.name}
        {...registration}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      <ErrorMessage errorMessage={error} />
    </div>
  );
};
