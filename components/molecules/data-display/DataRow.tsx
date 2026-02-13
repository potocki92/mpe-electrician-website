import { DataRowProps } from "./types";
import { RecursiveDataCell } from "./RecursiveDataCell";

/**
 * Represents a single table row.
 *
 * @template T Row object type
 */
export function DataRow<T extends { id: string | number }>({
  row,
  columns,
}: DataRowProps<T>) {
  return (
    <tr className="hover:bg-muted transition-colors">
      {columns.map((column) => (
        <RecursiveDataCell
          key={column.key}
          row={row}
          column={column}
        />
      ))}
    </tr>
  );
}