import { DataColumn, BaseRow } from "./types";
import { DataTableRow } from "@/components/atoms/DataTableRow";
import { DataCell } from "@/components/atoms/DataCell";
import { TableNestedRenderer } from "./TableNestedRenderer";

interface Props<T extends BaseRow> {
  row: T;
  columns: DataColumn<T>[];
}

export function TableRowRenderer<T extends BaseRow>({
  row,
  columns,
}: Props<T>) {
  return (
    <DataTableRow>
      {columns.map((column) => {
        const value = row[column.key];

        if (column.children && value) {
          return (
            <DataCell key={column.key}>
              <TableNestedRenderer
                value={value}
                columns={column.children}
              />
            </DataCell>
          );
        }

        return (
          <DataCell key={column.key}>
            {column.render
              ? column.render(row)
              : value ?? "-"}
          </DataCell>
        );
      })}
    </DataTableRow>
  );
}
