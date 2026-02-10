"use client";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export const CheckIcon = ({
  active,
  variant,
}: {
  active: boolean;
  variant: "blue" | "yellow";
}) => {
  if (!active)
    return <div className="w-4 h-4 rounded border border-white/20" />;

  return (
    <div
      className={cn(
        "w-4 h-4 rounded flex items-center justify-center",
        variant === "blue" ? "bg-blue-400" : "bg-yellow-500",
      )}
    >
      <Check className="w-3 h-3 text-black stroke-[3px]" />
    </div>
  );
};
