import { DataCell } from "@/components/atoms/data-display/DataCell";
import { RecursiveDataCellProps } from "./types";
import { DataRow } from "./DataRow";

/**
 * Recursively renders table cell content.
 * Supports unlimited nested depth.
 *
 * @template T Row object type
 */
export function RecursiveDataCell<T extends { id: string | number }>({
  row,
  column,
}: RecursiveDataCellProps<T>) {
  const value = row[column.key];

  if (
    column.children &&
    value &&
    typeof value === "object"
  ) {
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
            {Array.isArray(value)
              ? value.map((nestedRow, index) => (
                  <DataRow
                    key={index}
                    row={nestedRow}
                    columns={column.children!}
                  />
                ))
              : (
                  <DataRow
                    row={value}
                    columns={column.children}
                  />
                )}
          </tbody>
        </table>
      </DataCell>
    );
  }

  return (
    <DataCell>
      {column.render ? column.render(row) : String(value)}
    </DataCell>
  );
}