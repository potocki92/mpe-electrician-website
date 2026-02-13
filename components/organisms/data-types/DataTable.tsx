import { DataColumn, BaseRow } from "../molecules/types";
import { DataTableShell } from "@/components/atoms/DataTableShell";
import { DataTableElement } from "@/components/atoms/DataTableElement";
import { DataTableBody } from "@/components/atoms/DataTableBody";
import { TableHeader } from "../molecules/TableHeader";
import { TableRowRenderer } from "../molecules/TableRowRenderer";

interface Props<T extends BaseRow> {
  data: T[];
  columns: DataColumn<T>[];
}

export function DataTable<T extends BaseRow>({
  data,
  columns,
}: Props<T>) {
  return (
    <DataTableShell>
      <DataTableElement>
        <TableHeader columns={columns} />
        <DataTableBody>
          {data.map((row) => (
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
