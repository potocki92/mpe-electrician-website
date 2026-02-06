// FormCheckboxField.tsx
"use client";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/atoms/form/Checkbox";

interface FormCheckboxFieldProps {
  id: string;
  label?: string | React.ReactNode;
  checked?: boolean;     
  onCheckedChange?: (checked: boolean) => void; 
  className?: string;
}

export const FormCheckboxField = ({
  id,
  label,
  checked,
  onCheckedChange,
  className,
}: FormCheckboxFieldProps) => {
  return (
    <div className={cn("group flex items-start gap-3 py-1", className)}>
      <div className="flex h-5 items-center">
        <Checkbox
          id={id}
          checked={checked}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          className="transition-all duration-200 focus-visible:ring-yellow-500/20"
        />
      </div>
      {label && (
        <label
          htmlFor={id}
          className="cursor-pointer select-none text-sm leading-tight text-zinc-400 transition-colors group-hover:text-zinc-200"
        >
          {label}
        </label>
      )}
    </div>
  );
};