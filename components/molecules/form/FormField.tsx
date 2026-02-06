"use client";

import { UseFormRegisterReturn, FieldError, Control } from "react-hook-form";
import { InputLabel } from "@/components/atoms/form/InputLabel";
import { FormInput } from "@/components/atoms/form/Input";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";
import { cn } from "@/lib/utils";
import { Microcopy } from "@/components/atoms/form/Microcopy";
import { Radio } from "@/components/atoms/form/Radio";
import { FormChips } from "./FormChips";
import { FormTextarea } from "@/components/atoms/form/Textarea";
import { FormFileField } from "./FormFileField";
import { Checkbox } from "@/components/atoms/form/Checkbox";

const FieldComponents = {
  chips: FormChips,
  input: FormInput,
  radio: Radio,
  file: FormFileField,
  textarea: FormTextarea,
  checkbox: Checkbox,
} as const;

interface FormFieldProps {
  label?: string | React.ReactNode;
  placeholder?: string;
  type?: keyof typeof FieldComponents | string;
  autoComplete?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  hint?: string;
  className?: string;
  options?: readonly { label: string; value: string; icon?: string }[];
  control?: Control<any>;
}

export const FormField = ({
  label,
  placeholder,
  type = "input",
  registration,
  error,
  hint,
  className,
  options,
  control,
}: FormFieldProps) => {
  const Component =
    (FieldComponents[type as keyof typeof FieldComponents] as any) || FormInput;
  
  const isCheckbox = type === "checkbox";

  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      {/* 1. Standardowy Label (nad inputem) - nie pokazujemy dla checkboxa */}
      {!isCheckbox && label && (
        <InputLabel htmlFor={registration.name}>{label}</InputLabel>
      )}

      {/* 2. Obsługa Radio */}
      {type === "radio" && options ? (
        <div className="mt-1 flex flex-col gap-2">
          {options.map((option) => (
            <label
              key={option.value}
              className="group flex cursor-pointer items-center gap-3"
            >
              <Radio
                {...registration}
                value={option.value}
                id={`${registration.name}-${option.value}`}
              />
              <span className="text-sm text-zinc-400 transition-colors group-hover:text-white">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      ) : isCheckbox ? (
        /* 3. Obsługa Checkboxa - Label OBOK inputa */
        <label className="group flex cursor-pointer items-start gap-3 py-1">
          <div className="flex h-5 items-center">
            <Component
              {...registration}
              id={registration.name}
              className="transition-all duration-200"
            />
          </div>
          {label && (
            <span className="text-sm leading-tight text-zinc-400 transition-colors group-hover:text-zinc-200">
              {label}
            </span>
          )}
        </label>
      ) : (
        /* 4. Reszta komponentów (input, textarea, file, chips) */
        <Component
          {...(registration as any)}
          id={registration.name}
          type={type}
          placeholder={placeholder}
          options={options ?? []}
          control={control}
          name={registration.name}
        />
      )}

      {/* 5. Wspólna sekcja błędów i podpowiedzi */}
      <Microcopy error={error} hint={hint} />
      <ErrorMessage errorMessage={error} />
    </div>
  );
};