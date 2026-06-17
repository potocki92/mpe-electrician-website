/** subcomponents/field/error.tsx - module in form layout architecture. */
"use client";
import { FieldError as Error } from "react-hook-form";

import { ErrorIcon } from "@/components/layout/form/ui/layout/error_icon";
import { FieldError } from "@/components/layout/form/ui/layout/field_error";
import { cn } from "@/lib/utils";

type ErrorMessageProps = {
  errorMessage?: Error;
  className?: string;
  id?: string;
};

export const ErrorMessage = ({
  errorMessage,
  className,
  id,
}: ErrorMessageProps) => {
  if (!errorMessage?.message) return null;

  return (
    <div
      id={id}
      role="alert"
      aria-live="polite"
      className={cn(
        "flex items-center gap-1.5 mt-1.5 px-1",
        "animate-in fade-in slide-in-from-top-1 duration-200",
        className,
      )}
    >
      <ErrorIcon />
      <FieldError>{errorMessage.message}</FieldError>
    </div>
  );
};
