import { DataTableRow } from "@/components/atoms/data-display/table";
import { RecursiveDataCell } from "./RecursiveDataCell";
import { TableRowRendererProps } from "../types";

/**
 * Renders a single table row.
 *
 * Handles primitive values, custom render functions
 * and nested recursive column structures.
 */
export const TableRowRenderer = <T extends { id: string | number }>({
  row,
  columns,
}: TableRowRendererProps<T>) => {
  return (
    <DataTableRow>
      {columns.map((column) => (
        <RecursiveDataCell
          key={column.key}
          row={row}
          column={column}
        />
      ))}
    </DataTableRow>
  );
}