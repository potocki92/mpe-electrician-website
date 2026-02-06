import { UseFormRegisterReturn, FieldError, Control } from "react-hook-form";
import { InputLabel } from "@/components/atoms/form/InputLabel";
import { FormInput } from "@/components/atoms/form/Input";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";
import { cn } from "@/lib/utils";
import { Microcopy } from "@/components/atoms/form/Microcopy";
import { Radio } from "@/components/atoms/form/Radio";
import { Checkbox } from "@/components/atoms/form/Checkbox";
import { FormChips } from "./FormChips";
import { FormTextarea } from "@/components/atoms/form/Textarea";
import { FormFileField } from "./FormFileField";

const FieldComponents = {
  chips: FormChips,
  input: FormInput,
  radio: Radio,
  file: FormFileField,
  textarea: FormTextarea,
  checkbox: Checkbox,
} as const;

interface FormFieldProps {
  label: string;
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
  autoComplete,
  registration,
  error,
  hint,
  className,
  options,
  control,
}: FormFieldProps) => {
  const Component =
    FieldComponents[type as keyof typeof FieldComponents] || FormInput;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      <InputLabel htmlFor={registration.name}>{label}</InputLabel>

      {type === "radio" && options ? (
        <div className="flex flex-col gap-2 mt-1">
          {options.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Radio
                {...registration}
                value={option.value}
                id={`${registration.name}-${option.value}`}
              />
              <span className="text-zinc-400 group-hover:text-white transition-colors text-sm">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      ) : (
        <Component
          {...(registration as any)} 
          id={registration.name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          options={options ?? []}
          control={control}
          name={registration.name}
        />
      )}

      <Microcopy error={error} hint={hint} />
      <ErrorMessage errorMessage={error} />
    </div>
  );
};
