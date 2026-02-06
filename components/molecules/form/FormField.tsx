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
import { FormCheckboxField } from "./FormCheckboxField.tsx";

const FieldComponents = {
  chips: FormChips,
  input: FormInput,
  radio: Radio,
  file: FormFileField,
  textarea: FormTextarea,
  checkbox: FormCheckboxField,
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
      {/* Renderujemy górny label tylko dla pól tekstowych, selectów itp. */}
      {!isCheckbox && label && (
        <InputLabel htmlFor={registration.name}>{label}</InputLabel>
      )}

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
      ) : (
        <Component
          {...(registration as any)}
          id={registration.name}
          type={type}
          label={label} // Przekazujemy label do środka komponentu (np. dla Checkboxa)
          placeholder={placeholder}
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
