import React, { useState } from "react";
import { TableRow } from "./TableRow";
import { TableEmptyState } from "./TableEmptyState";
import { ColumnDef } from "./types";
import { TableHead } from "./TableHeader";

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  renderSubComponent?: (item: T) => React.ReactNode;
  getRowClassName?: (item: T) => string;
  getRowProps?: (item: T) => React.HTMLAttributes<HTMLTableRowElement>;
}
export const DataTable = <T extends { id: string | number }>({
  data,
  columns,
  renderSubComponent,
  getRowClassName,
  getRowProps,
}: DataTableProps<T>) => {
  const [expandedId, setExpandedId] = useState<T["id"] | null>(null);

  const toggleRow = (id: T["id"]) => {
    if (!renderSubComponent) return;
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="hidden md:block overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl">
      <table className="w-full text-left border-collapse">
        <TableHead columns={columns} />
        <tbody className="divide-y divide-white/5">
          {data.length > 0 ? (
            data.map((item) => (
              <TableRow
                key={item.id}
                item={item}
                columns={columns}
                isExpanded={expandedId === item.id}
                onRowClick={() => toggleRow(item.id)}
                renderSubComponent={renderSubComponent}
                getRowClassName={getRowClassName}
                getRowProps={getRowProps}
              />
            ))
          ) : (
            <TableEmptyState colSpan={columns.length} />
          )}
        </tbody>
      </table>
    </div>
  );
};
