import { DataCell } from "@/components/atoms/DataCell";
import { RecursiveDataCellProps, BaseRow } from "../types";
import { TableRowRenderer } from "./TableRowRenderer";

/**
 * Recursively renders table cell content.
 *
 * Supports unlimited nested depth.
 */
export function RecursiveDataCell<T extends BaseRow>({
  row,
  column,
}: RecursiveDataCellProps<T>) {
  const value = row[column.key];

  if (column.children && value && typeof value === "object") {
    const rows = Array.isArray(value) ? value : [value];

    return (
      <DataCell>
        <table className="w-full border text-xs">
          <thead>
            <tr>
              {column.children.map((child) => (
                <th key={child.key} className="border px-2 py-1">
                  {child.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((nestedRow) => (
              <TableRowRenderer
                key={(nestedRow as BaseRow).id}
                row={nestedRow as BaseRow}
                columns={column.children!}
              />
            ))}
          </tbody>
        </table>
      </DataCell>
    );
  }

  return (
    <DataCell>
      {column.render ? column.render(row) : String(value ?? "-")}
    </DataCell>
  );
}