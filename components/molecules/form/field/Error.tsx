"use client";
import { FieldError as Error } from "react-hook-form";

import { ErrorIcon } from "@/components/atoms/form/layout/ErrorIcon";
import { FieldError } from "@/components/atoms/form/layout/FieldError";
import { cn } from "@/lib/utils";

type ErrorMessageProps = {
  errorMessage?: Error;
  className?: string;
};

export const ErrorMessage = ({
  errorMessage,
  className,
}: ErrorMessageProps) => {
  if (!errorMessage?.message) return null;

  return (
    <div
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
