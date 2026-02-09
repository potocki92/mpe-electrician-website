// components/molecules/form/field/Wrapper.tsx
import { useFormContext } from "react-hook-form";
import { Label } from "@/components/atoms/form/Label";
import { ErrorMessage } from "@/components/molecules/form/field/Error";
import { Microcopy } from "@/components/atoms/form/Microcopy";
import { ReactNode } from "react";

interface FieldWrapperProps {
  name: string;
  label?: ReactNode;
  hint?: string | ReactNode;
  children: React.ReactNode;
  isCheckbox?: boolean;
}

// components/molecules/form/field/Wrapper.tsx
export const FieldWrapper = ({ name, label, hint, children, isCheckbox }: FieldWrapperProps) => {
  const { formState: { errors } } = useFormContext();
  const error = errors[name];

  return (
    <div className="flex w-full flex-col gap-1.5">
      {!isCheckbox && label && <Label htmlFor={name}>{label}</Label>}

      {/* Logika: Jeśli checkbox, pokazuj hint ZAWSZE. Jeśli nie, tylko gdy brak błędu */}
      {(isCheckbox || !error) && hint && (
        <Microcopy>{hint}</Microcopy>
      )}

      {isCheckbox ? (
        <label htmlFor={name} className="group flex cursor-pointer items-start gap-3 py-1">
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