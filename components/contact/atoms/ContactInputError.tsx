import { FieldError } from "react-hook-form";

type ContactInputErrorProps = {
  inputError?: FieldError;
};
export const ContactInputError = ({ inputError }: ContactInputErrorProps) => {
  return (
    inputError && (
      <p className="text-destructive text-xs mt-1 animate-in slide-in-from-top-1">
        {inputError.message}
      </p>
    )
  );
};
