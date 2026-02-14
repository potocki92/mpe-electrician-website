import { DataTableProps } from "../types";
import { DataTableShell, DataTableElement, DataTableBody} from "@/components/atoms/data-table/table/table";
import { TableHeader, TableRowRenderer } from "@/components/molecules/data-display/table";
import { generateColumnsFromData } from "@/lib/utils/generateColumnFromData";

/**
 * Desktop table organism.
 *
 * Renders structured tabular data using semantic `<table>` layout.
 *
 * @template T Row object type
 */
export const DataTable = <T extends { id: string | number }>({
  data,
  columns,
}: DataTableProps<T>) => {
  if (!data.length) return null;
  const resolvedColumns = columns ?? generateColumnsFromData(data[0]);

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
            />
          ))}
        </DataTableBody>
      </DataTableElement>
    </DataTableShell>
  );
}