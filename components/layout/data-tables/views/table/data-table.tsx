import { useMemo, useState } from "react";

import {
  DataTableShell,
  DataTableElement,
  DataTableBody,
} from "@/components/layout/data-tables/primitives/table";
import {
  TableHeader,
  TableRowRenderer,
} from "@/components/layout/data-tables/subcomponents/table";
import { generateColumnsFromData } from "@/components/layout/data-tables/utils/generate-columns-from-data";

import { DataTableProps } from "../../types/grid-types";

/**
 * Desktop table organism.
 *
 * Renders structured tabular data using semantic `<table>` layout.
 *
 * @template T Row object type
 */
export const DataTable = <T extends { id: string | number }>(
  { 
    data, 
    columns, 
    renderSubComponent, 
    onRowClick 
  }: DataTableProps<T>
) => {
  const [expandedRowId, setExpandedRowId] = useState<string | number | null>(
    null
  );

  const resolvedColumns = useMemo(
    () => columns ?? (data[0] ? generateColumnsFromData(data[0]) : []),
    [columns, data]
  )

  if (!data.length || !resolvedColumns.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-10 text-muted-foreground">
        <p className="text-sm">
          Brak danych do wyświetlenia
        </p>
      </div>
    )
  }
  const handleRowClick = (row: T) => {
    if (renderSubComponent) {
      setExpandedRowId((prev) => (prev === row.id ? null : row.id));
    }

    onRowClick?.(row);
  };
  
  return (
    <DataTableShell>
      <DataTableElement>
        <TableHeader columns={resolvedColumns} />
        <DataTableBody>
          {data.map((row) => (
            <TableRowRenderer
              key={row.id}
              row={row}
              columns={resolvedColumns}
              isExpanded={expandedRowId === row.id}
              onRowClick={() => handleRowClick(row)}
              renderSubComponent={renderSubComponent}
            />
          ))}
        </DataTableBody>
      </DataTableElement>
    </DataTableShell>
  );
};
