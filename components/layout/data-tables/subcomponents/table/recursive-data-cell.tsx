import { useState } from "react";

import {
  DataCell,
  DataHeaderCell,
  DataTableElement,
  DataTableBody,
  DataTableHeadRow,
  DataTableShell,
  DataTableHead,
} from "@/components/layout/data-tables/primitives/table";

import { RecursiveDataCellProps, BaseRow } from "../types";

import { TableRowRenderer } from "./table-row-renderer";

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
  isExpanded = false,
}: RecursiveDataCellProps<T>) => {
  const value = row[column.key];
  const [expandedRowId, setExpandedRowId] = useState<string | number | null>(
    null,
  );

  const handleRowClick = (id: string | number) => {
    setExpandedRowId((prev) => (prev === id ? null : id));
  };

  const hasChildren = column.children && value && typeof value === "object";

  if (hasChildren) {
    const rows = (Array.isArray(value) ? value : [value]) as T[];

    return (
      <DataCell className={column.bodyCellClassName}>
        <DataTableShell>
          <DataTableElement>
            <DataTableHead>
              <DataTableHeadRow>
                {column.children!.map((child) => (
                  <DataHeaderCell key={child.key}>
                    {child.header}
                  </DataHeaderCell>
                ))}
              </DataTableHeadRow>
            </DataTableHead>

            <DataTableBody>
              {rows.map((nestedRow) => (
                <TableRowRenderer
                  key={nestedRow.id}
                  row={nestedRow}
                  columns={column.children!}
                  isExpanded={expandedRowId === nestedRow.id}
                  onRowClick={() => handleRowClick(nestedRow.id)}
                />
              ))}
            </DataTableBody>
          </DataTableElement>
        </DataTableShell>
      </DataCell>
    );
  }

  return (
    <DataCell className={column.bodyCellClassName}>
      {column.render ? column.render(row, isExpanded) : String(value ?? "-")}
    </DataCell>
  );
};
