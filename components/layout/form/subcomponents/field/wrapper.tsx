/** subcomponents/field/wrapper.tsx - module in form layout architecture. */
"use client";

import { ReactNode } from "react";
import { useFormContext } from "react-hook-form";

import { ErrorMessage } from "@/components/layout/form/subcomponents/field/error";
import { FieldLabel, FieldMicrocopy } from "@/components/layout/form/ui/layout";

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
  const hasError = Boolean(error?.message);

  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = hasError ? `${name}-error` : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {!isCheckbox && label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}

      {hint && <FieldMicrocopy id={hintId}>{hint}</FieldMicrocopy>}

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

      <ErrorMessage id={errorId} errorMessage={error as any} />
    </div>
  );
};
