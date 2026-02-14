import { DataTableShellProps } from "../types";

/**
 * Scrollable table wrapper component.
 *
 * Provides horizontal scrolling behavior for responsive layouts.
 *
 * @param props.children - Table element
 * @returns Scrollable container
 */
export const DataTableShell = ({ children }: DataTableShellProps) => {
  return (
    <div className="w-full overflow-x-auto">
      {children}
    </div>
  );
}