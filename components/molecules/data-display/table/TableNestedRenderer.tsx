import { DataTableShell, DataTableElement, DataTableBody  } from "@/components/atoms/data-display/table";
import { TableHeader } from "./TableHeader";
import { TableRowRenderer } from "./TableRowRenderer";
import { DataColumn, BaseRow } from "../types";

/**
 * Renders nested table structures for recursive columns.
 *
 * Automatically normalizes single object values into arrays.
 */
export const TableNestedRenderer = <T extends BaseRow>({
  value,
  columns,
}: {
  value: T | T[];
  columns: DataColumn<T>[];
}) => {
  const rows = Array.isArray(value) ? value : [value];

  return (
    <DataTableShell>
      <DataTableElement>
        <TableHeader columns={columns} />
        <DataTableBody>
          {rows.map((row) => (
            <TableRowRenderer
              key={row.id}
              row={row}
              columns={columns}
            />
          ))}
        </DataTableBody>
      </DataTableElement>
    </DataTableShell>
  );
}