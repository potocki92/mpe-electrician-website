import { Input } from "@/components/ui/input";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { ContactInputError } from "../atoms/ContactInputError";
import { ContactInputLabel } from "../atoms/ContactIInputLabel";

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
    <div className="w-full">
      <ContactInputLabel>{label}</ContactInputLabel>
      <Input
        {...registration}
        type={type}
        placeholder={placeholder}
        className="bg-background/50 border-white/10 focus:border-yellow-500/50 transition-colors"
      />
      <ContactInputError inputError={error} />
    </div>
  );
};
