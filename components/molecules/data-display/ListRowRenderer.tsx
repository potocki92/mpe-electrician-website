import { DataColumn, BaseRow } from "./types";
import { DataListCard } from "@/components/atoms/DataListCard";
import { DataListLabel } from "@/components/atoms/DataListLabel";
import { DataListValue } from "@/components/atoms/DataListValue";

interface Props<T extends BaseRow> {
  row: T;
  columns: DataColumn<T>[];
}

export function ListRowRenderer<T extends BaseRow>({
  row,
  columns,
}: Props<T>) {
  return (
    <DataListCard>
      {columns.map((column) => {
        const value = row[column.key];

        return (
          <div key={column.key}>
            <DataListLabel>{column.header}</DataListLabel>

            {column.children && value ? (
              <div className="pl-4 border-l space-y-2">
                {(Array.isArray(value)
                  ? value
                  : [value]
                ).map((nested) => (
                  <ListRowRenderer
                    key={nested.id}
                    row={nested}
                    columns={column.children!}
                  />
                ))}
              </div>
            ) : (
              <DataListValue>
                {column.render
                  ? column.render(row)
                  : value ?? "-"}
              </DataListValue>
            )}
          </div>
        );
      })}
    </DataListCard>
  );
}
