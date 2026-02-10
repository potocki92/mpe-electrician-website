"use client";
import { FieldError } from "react-hook-form";

import { ErrorIcon } from "@/components/atoms/form/ErrorIcon";
import { ErrorText } from "@/components/atoms/form/ErrorText";
import { cn } from "@/lib/utils";

type ErrorMessageProps = {
  errorMessage?: FieldError;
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
      <ErrorText>{errorMessage.message}</ErrorText>
    </div>
  );
};
