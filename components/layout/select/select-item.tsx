"use client";
import { CheckIcon } from "./ui/check-icon";
import { cn } from "@/lib/utils";

import { useSelectContext } from "./context";

type ItemProps = {
  id: string;
  title: string;
  description?: string;
  variant?: "blue" | "yellow";
};

export const SelectItem = ({
  id,
  title,
  description,
  variant = "blue",
}: ItemProps) => {
  const { selectedIds, onToggle } = useSelectContext();
  const isSelected = selectedIds.includes(id);

  return (
    <button type="button" aria-pressed={isSelected}
      onClick={() => onToggle(id)}
      className={cn(
        "flex items-center justify-between w-full text-left p-3 rounded-lg cursor-pointer transition-all border",
        isSelected
          ? variant === "blue"
            ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
            : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
          : "text-white/70 border-transparent hover:bg-white/5",
      )}
    >
      <div className="flex flex-col pr-2">
        <span className="text-xs sm:text-sm">{title}</span>
        {description && (
          <span className="text-[10px] text-white/40">{description}</span>
        )}
      </div>
      <CheckIcon active={isSelected} variant={variant} />
    </button>
  );
};
