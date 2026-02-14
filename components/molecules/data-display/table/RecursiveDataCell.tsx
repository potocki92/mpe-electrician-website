import { 
  DataCell, 
  DataHeaderCell, 
  DataTableElement, 
  DataTableBody, 
  DataTableHeadRow, 
  DataTableShell, 
  DataTableHead 
} from "@/components/atoms/data-display/table";

import { RecursiveDataCellProps, BaseRow } from "../types";
import { TableRowRenderer } from "./TableRowRenderer";

/**
 * Recursively renders table cell content.
 *
 * Uses atomic table primitives to preserve
 * design-system consistency.
 *
 * Supports unlimited nested depth.
 */
export const RecursiveDataCell = <T extends BaseRow>({
  row,
  column,
}: RecursiveDataCellProps<T>) => {
  const value = row[column.key];

  if (column.children && value && typeof value === "object") {
    const rows = Array.isArray(value) ? value : [value];

    return (
      <DataCell>
        <DataTableShell>
          <DataTableElement>
            <DataTableHead>
              <DataTableHeadRow>
                {column.children.map((child) => (
                  <DataHeaderCell key={child.key}>
                    {child.header}
                  </DataHeaderCell>
                ))}
              </DataTableHeadRow>
            </DataTableHead>

            <DataTableBody>
              {rows.map((nestedRow) => (
                <TableRowRenderer
                  key={(nestedRow as BaseRow).id}
                  row={nestedRow as BaseRow}
                  columns={column.children!}
                />
              ))}
            </DataTableBody>
          </DataTableElement>
        </DataTableShell>
      </DataCell>
    );
  }

  return (
    <DataCell>
      {column.render ? column.render(row) : String(value ?? "-")}
    </DataCell>
  );
}