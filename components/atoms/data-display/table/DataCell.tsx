import { cn } from "@/lib/utils";

import { DataCellProps } from "../types";

/**
 * Atomic table cell component.
 *
 * Represents a single `<td>` element within a table row.
 * Designed as a low-level primitive used inside DataTableRow.
 *
 * @param props.children - Content rendered inside the cell
 * @returns Table cell element
 */
export const DataCell = ({ children, className }: DataCellProps) => {

  console.log(className);
  
  return (
    <td
      className={cn(
        "p-5 animate-in fade-in slide-in-from-top-2 duration-300",
        className,
      )}
    >
      {children}
    </td>
  );
};
