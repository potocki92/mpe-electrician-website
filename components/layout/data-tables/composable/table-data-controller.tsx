"use client"
import { useState } from "react";

import { ColumnDef } from "@/types/types";

import { TableEmptyState } from "./table-empty-state";
import { TableRow } from "./table-row";

interface DataTableControllerProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  renderSubComponent?: (item: T) => React.ReactNode;
  getRowClassName?: string | ((item: T) => string);
  getRowProps?: (item: T) => React.HTMLAttributes<HTMLTableRowElement>;
  expandMode?: "table" | "overlay";
}

/**
 * Kontroler renderowania wierszy dla composable API.
 */
export const TableDataController = <T extends { id: string | number }>({
  data,
  columns,
  renderSubComponent,
  getRowClassName,
  getRowProps,
  expandMode = "table",
}: DataTableControllerProps<T>) => {
  const [expandedId, setExpandedId] = useState<T["id"] | null>(null);

  const toggleRow = (id: T["id"]) => {
    if (!renderSubComponent) return;
    setExpandedId((prev) => (prev === id ? null : id));
  };

  if (data.length === 0) {
    return <TableEmptyState colSpan={columns.length} />;
  }

  return (
    <>
      {data.map((item) => (
        <TableRow
          key={item.id}
          item={item}
          columns={columns}
          isExpanded={expandedId === item.id}
          onRowClick={() => toggleRow(item.id)}
          renderSubComponent={renderSubComponent}
          getRowClassName={getRowClassName}
          getRowProps={getRowProps}
          expandMode={expandMode}
        />
      ))}
    </>
  );
};
