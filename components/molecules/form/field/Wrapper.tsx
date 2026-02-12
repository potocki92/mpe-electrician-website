"use client";

import { ReactNode } from "react";
import { useFormContext } from "react-hook-form";

import { FieldLabel, FieldMicrocopy } from "@/components/atoms/form/layout";
import { ErrorMessage } from "@/components/molecules/form/field/Error";

interface FieldWrapperProps {
  name: string;
  label?: ReactNode;
  hint?: string | ReactNode;
  children: React.ReactNode;
  isCheckbox?: boolean;
  externalError?: string;
}

export const FieldWrapper = ({
  name,
  label,
  hint,
  children,
  isCheckbox,
  externalError,
}: FieldWrapperProps) => {
  const {
    formState: { errors },
  } = useFormContext();
  const error = errors[name] || { message: externalError };

  return (
    <div className="flex w-full flex-col gap-1.5">
      {!isCheckbox && label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}

      {hint && <FieldMicrocopy>{hint}</FieldMicrocopy>}

      {isCheckbox ? (
        <label
          htmlFor={name}
          className="group flex cursor-pointer items-start gap-3 py-1"
        >
          <div className="flex h-5 items-center shrink-0">{children}</div>
          {label && (
            <span className="text-sm leading-tight text-zinc-400 group-hover:text-zinc-200 transition-colors">
              {label}
            </span>
          )}
        </label>
      ) : (
        children
      )}

      <ErrorMessage errorMessage={error as any} />
    </div>
  );
};
