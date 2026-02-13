import { DataTableHeadProps } from "./types";
import { DataHeaderCell } from "@/components/atoms/data-display/DataHeaderCell";

/**
 * Renders table header row.
 *
 * @template T Row type
 */
export function DataTableHead<T extends { id: string | number }>({
  columns,
}: DataTableHeadProps<T>) {
  return (
    <thead>
      <tr>
        {columns.map((column) => (
          <DataHeaderCell
            key={String(column.key)}
            className={column.className}
          >
            {column.header}
          </DataHeaderCell>
        ))}
      </tr>
    </thead>
  );
}