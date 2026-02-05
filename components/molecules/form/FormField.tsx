import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { Form } from "@/components/molecules/form";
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
      <Form.InputLabel>{label}</Form.InputLabel>
      <Form.Input {...registration} type={type} placeholder={placeholder} />
      <Form.ErrorMessage errorMessage={error} />
    </div>
  );
};
