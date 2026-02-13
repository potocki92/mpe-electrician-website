import { DataTableShellProps } from "./types";

/**
 * Atomic table container wrapper.
 *
 * @param props.children Table content
 * @returns Styled table wrapper
 */
export function DataTableShell({ children }: DataTableShellProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse border text-sm">
        {children}
      </table>
    </div>
  );
}