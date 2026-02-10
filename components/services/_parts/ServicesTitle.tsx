"use client";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

type ServiceTitleProps = {
  title: string;
  isExpanded?: boolean;
  isSelected: boolean;
}
export const ServiceTitle = ({
  title,
  isExpanded,
  isSelected,
}: ServiceTitleProps) => (
  <div itemProp="name" className="flex items-center gap-4">
    <ChevronDown
      className={cn(
        "w-4 h-4 text-white/20 transition-transform",
        isExpanded && "rotate-180",
      )}
    />
    <span
      className={cn(
        "text-white font-medium transition-colors",
        isSelected && "text-yellow-500",
      )}
    >
      {title}
    </span>
  </div>
);
