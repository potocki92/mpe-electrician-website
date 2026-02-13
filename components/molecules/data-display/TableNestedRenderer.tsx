import { DataColumn } from "./types";
import { DataTableShell } from "@/components/atoms/DataTableShell";
import { DataTableElement } from "@/components/atoms/DataTableElement";
import { DataTableBody } from "@/components/atoms/DataTableBody";
import { TableHeader } from "./TableHeader";
import { TableRowRenderer } from "./TableRowRenderer";

interface Props {
  value: any;
  columns: DataColumn<any>[];
}

export const TableNestedRenderer = ({ value, columns }: Props) => {
  const rows = Array.isArray(value) ? value : [value];

  return (
    <DataTableShell>
      <DataTableElement>
        <TableHeader columns={columns} />
        <DataTableBody>
          {rows.map((row) => (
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
