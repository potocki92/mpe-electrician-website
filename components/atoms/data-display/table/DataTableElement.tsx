import { DataTableElementProps } from "../types";

/**
 * Root table element component.
 *
 * Provides base styling and structure for the table layout.
 *
 * @param props.children - Table content (thead, tbody, etc.)
 * @returns Styled table element
 */
export function DataTableElement({ children }: DataTableElementProps) {
  return (
    <table className="w-full border-collapse text-sm">
      {children}
    </table>
  );
}