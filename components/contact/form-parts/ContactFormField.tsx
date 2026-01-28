import { Input } from "@/components/ui/input";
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
    <div className="w-full">
      <label className="text-sm font-semibold text-white/70 block mb-2">
        {label}
      </label>
      <Input
        {...registration}
        type={type}
        placeholder={placeholder}
        className="bg-background/50 border-white/10 focus:border-yellow-500/50 transition-colors"
      />
      {error && (
        <p className="text-destructive text-xs mt-1 animate-in slide-in-from-top-1">
          {error.message}
        </p>
      )}
    </div>
  );
};
