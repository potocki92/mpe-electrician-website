/** subcomponents/chips/chip.tsx - module in form layout architecture. */
"use client";

import React from "react";

import { BaseChip } from "@/components/layout/form/ui/inputs";

interface ChipProps {
  label: string;
  icon?: React.ReactNode;
  selected?: boolean;
  onClick: () => void;
}

export const Chip = ({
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
