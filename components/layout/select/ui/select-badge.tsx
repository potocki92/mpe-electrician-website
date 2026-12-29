"use client";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SelectBadgeProps = {
  label: string;
  variant?: "primary" | "secondary";
  onRemove?: () => void;
  icon?: React.ReactNode;
};

export const SelectBadge = ({
  label,
  variant = "primary",
  onRemove,
  icon,
}: SelectBadgeProps) => (
  <Badge
    variant="secondary"
    className={cn(
      "font-bold border-none pl-2 pr-1 py-1 text-[10px] sm:text-xs",
      variant === "primary"
        ? "bg-blue-500/20 text-blue-200"
        : "bg-yellow-500/10 text-yellow-200",
    )}
  >
    <span className="flex items-center gap-1">
      {icon}
      {label}
    </span>
    <X
      className="w-3.5 h-3.5 ml-1 cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        onRemove?.();
      }}
    />
  </Badge>
);
