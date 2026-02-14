import { DataTableRowProps } from "../types";

/**
 * Table row component.
 *
 * Represents a single `<tr>` element inside `<tbody>`.
 *
 * @param props.children - Table cells
 * @returns Table row element
 */
export const DataTableRow = ({ children }: DataTableRowProps) => {
  return (
    <tr className="hover:bg-muted/40 transition-colors">
      {children}
    </tr>
  );
}