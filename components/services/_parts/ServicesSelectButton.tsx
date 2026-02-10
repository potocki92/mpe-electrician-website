"use client";
import { Check, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

interface ServicesSelectButtonProps {
  isSelected: boolean;
  onClick: (e: React.MouseEvent) => void;
}

export const ServicesSelectButton = ({
  isSelected,
  onClick,
}: ServicesSelectButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "cursor-pointer gap-2 p-2 rounded-lg border transition-colors inline-flex text-xs items-center justify-center",
        isSelected
          ? "bg-yellow-500 text-black"
          : "bg-white/5 text-white hover:bg-white/10",
      )}
    >
      {isSelected ? (
        <>
          <Check className="w-3 h-3" /> Wybrano{" "}
        </>
      ) : (
        <>
          <Plus className="w-3 h-3" />
          Dodaj do wyceny
        </>
      )}
    </button>
  );
};
