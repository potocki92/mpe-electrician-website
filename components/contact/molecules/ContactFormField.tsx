import { ContactInput } from "../atoms/ContactInput";
import { ContactInputError } from "../atoms/ContactInputError";
import { ContactInputLabel } from "../atoms/ContactIInputLabel";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";

interface ContactFormFieldProps {
  label: string;
  placeholder: string;
  type?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
}

export const ContactFormField = ({
  label,
  placeholder,
  type = "text",
  registration,
  error,
}: ContactFormFieldProps) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <ContactInputLabel>{label}</ContactInputLabel>
      <ContactInput {...registration} type={type} placeholder={placeholder} />
      <ContactInputError inputError={error} />
    </div>
  );
};
