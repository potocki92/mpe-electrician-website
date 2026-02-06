"use client";

import { useController } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Microcopy } from "@/components/atoms/form/Microcopy";

interface FormChipsProps {
  name: string;
  control: any;
  options: readonly { label: string; value: string; icon?: string }[];
  hint?: string;
  error?: any;
}

export const FormChips = ({
  name,
  control,
  options,
  hint,
  error,
}: FormChipsProps) => {
  const {
    field: { value, onChange },
  } = useController({ name, control });

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "cursor-pointer flex items-center justify-center gap-2 p-3 rounded-xl border transition-all duration-200",
              "text-sm font-medium",
              value === option.value
                ? "bg-yellow-500 border-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-white",
            )}
          >
            <span>{option.icon}</span>
            {option.label}
          </button>
        ))}
      </div>

      <Microcopy error={error} hint={hint} />
    </div>
  );
};
