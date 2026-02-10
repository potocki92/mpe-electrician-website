"use client";
import { ChevronDown } from "lucide-react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

import { useSelectContext } from "./context";

interface SelectTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  placeholder?: string;
  renderBadge?: (id: string) => React.ReactNode;
}

export const SelectTrigger = forwardRef<HTMLDivElement, SelectTriggerProps>(
  ({ placeholder, renderBadge, className, ...props }, ref) => {
    const { selectedIds } = useSelectContext();

    return (
      <div
        ref={ref}
        {...props}
        className={cn(
          "relative flex min-h-12.5 w-full items-center justify-between rounded-xl border bg-white/5 px-3 py-2 text-sm transition-colors hover:bg-white/10 cursor-pointer",
          selectedIds.length > 0 ? "border-blue-500/50" : "border-white/10",
          className
        )}
      >
        <div className="flex flex-wrap gap-1.5 mr-6">
          {selectedIds.length === 0 && (
            <span className="text-white/40 text-xs">{placeholder}</span>
          )}
          {selectedIds.map((id) => renderBadge?.(id))}
        </div>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
      </div>
    );
  }
);

SelectTrigger.displayName = "SelectTrigger";