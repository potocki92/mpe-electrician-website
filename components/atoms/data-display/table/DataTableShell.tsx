import { DataTableShellProps } from "@/components/organisms/data-display/types/base.types";
import { cn } from "@/lib/utils";

/**
 * Scrollable table wrapper component.
 *
 * Provides horizontal scrolling behavior for responsive layouts.
 *
 * @param props.children - Table element
 * @returns Scrollable container
 */
export const DataTableShell = ({
  children,
  className,
}: DataTableShellProps) => {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
};
