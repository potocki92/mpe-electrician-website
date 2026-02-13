import { DataTableShellProps } from "./types";

/**
 * Atomic table container wrapper.
 *
 * @param props.children Table content
 * @returns Styled table wrapper
 */
export const DataTableShell = ({ children }: DataTableShellProps) => {
  return (
    <div className="w-full overflow-x-auto">
     {children}
    </div>
  );
}
