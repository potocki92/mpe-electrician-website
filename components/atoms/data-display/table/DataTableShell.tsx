import { cn } from "@/lib/utils";

import { DataTableShellProps } from "../types";

/**
 * Scrollable table wrapper component.
 *
 * Provides horizontal scrolling behavior for responsive layouts.
 *
 * @param props.children - Table element
 * @returns Scrollable container
 */
export const DataTableShell = ({ children, className }: DataTableShellProps) => {
  return <div className={cn(
          "overflow-x-auto no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl",
          className,
        )}>{children}</div>;
};
