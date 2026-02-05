import { FieldError } from "react-hook-form";

type ErrorMessageProps = {
  errorMessage?: FieldError;
};
export const ErrorMessage = ({ errorMessage }: ErrorMessageProps) => {
  return (
    errorMessage && (
      <span className="text-destructive text-xs mt-1 animate-in slide-in-from-top-1">
        {errorMessage.message}
      </span>
    )
  );
};
