import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { InputLabel } from "@/components/atoms/form/InputLabel";
import { FormInput } from "@/components/atoms/form/Input";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";
interface FormFieldProps {
  label: string;
  placeholder: string;
  type?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
}

export const FormField = ({
  label,
  placeholder,
  type = "text",
  registration,
  error,
}: FormFieldProps) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <InputLabel>{label}</InputLabel>
      <FormInput {...registration} type={type} placeholder={placeholder} />
      <ErrorMessage errorMessage={error} />
    </div>
  );
};
