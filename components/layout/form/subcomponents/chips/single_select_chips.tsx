/** subcomponents/chips/single_select_chips.tsx - module in form layout architecture. */
"use client";

import { ReactNode } from "react";

import { BaseChip } from "@/components/layout/form/ui/inputs";
import { cn } from "@/lib/utils";

export interface ChipOption<T extends string = string> {
  label: string;
  value: T;
  icon?: ReactNode;
}

interface SingleSelectChipsProps<T extends string = string> {
  options: readonly ChipOption<T>[];
  value?: T;
  onChange: (value: T) => void;
  className?: string;
}

interface ChipProps {
  label: string;
  icon?: ReactNode;
  selected?: boolean;
  onClick: () => void;
}

export const ChipItem = ({
  label,
  icon,
  selected,
  onClick,
}: ChipProps) => {
  return (
    <BaseChip selected={selected} onClick={onClick}>
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </BaseChip>
  );
};

export const SingleSelectChips = <T extends string>({
  options,
  value,
  onChange,
  className,
}: SingleSelectChipsProps<T>) => {
  return (
    <div className={cn("grid grid-cols-2 gap-2 w-full", className)}>
      {options.map((option) => (
        <ChipItem
          key={option.value}
          label={option.label}
          icon={option.icon}
          selected={value === option.value}
          onClick={() => onChange(option.value)}
        />
      ))}
    </div>
  );
};
