import { useState } from "react";

import {
  DataTableShell,
  DataTableElement,
  DataTableBody,
} from "@/components/atoms/data-display/table";
import {
  TableHeader,
  TableRowRenderer,
} from "@/components/molecules/data-display/table";
import { generateColumnsFromData } from "@/lib/utils/generateColumnFromData";

import { DataTableProps } from "../types";

/**
 * Desktop table organism.
 *
 * Renders structured tabular data using semantic `<table>` layout.
 *
 * @template T Row object type
 */
export const DataTable = <T extends { id: string | number }>(
  { data, columns, renderSubComponent }: DataTableProps<T>
) => {
  const [expandedRowId, setExpandedRowId] = useState<string | number | null>(
    null
  );

  if (!data.length) return (
    <div className="p-8 text-center text-muted-foreground">No data</div>
  );

  const resolvedColumns = columns ?? generateColumnsFromData(data[0]);

  const handleRowClick = (rowId: string | number) => {
    setExpandedRowId((prev) => (prev === rowId ? null : rowId));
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
              onRowClick={() => handleRowClick(row.id)}
              renderSubComponent={renderSubComponent}
              getRowClassName={row.}
            />
          ))}
        </DataTableBody>
      </DataTableElement>
    </DataTableShell>
  );
};
