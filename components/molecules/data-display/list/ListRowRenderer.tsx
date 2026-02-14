import {
  DataColumn,
  BaseRow,
  ListRowRendererProps,
} from "../types";
import { DataListCard } from "@/components/atoms/DataListCard";
import { DataListLabel } from "@/components/atoms/DataListLabel";
import { DataListValue } from "@/components/atoms/DataListValue";

/**
 * Recursively renders mobile list representation of table data.
 *
 * Designed for responsive layouts where table-based
 * structures are not suitable.
 */
export function ListRowRenderer<T extends BaseRow>({
  row,
  columns,
}: ListRowRendererProps<T>) {
  return (
    <DataListCard>
      {columns.map((column) => {
        const value = row[column.key];

        return (
          <div key={column.key}>
            <DataListLabel>{column.header}</DataListLabel>

            {column.children && value && typeof value === "object" ? (
              <div className="pl-4 border-l space-y-2">
                {(Array.isArray(value) ? value : [value]).map(
                  (nested) => (
                    <ListRowRenderer
                      key={(nested as BaseRow).id}
                      row={nested as BaseRow}
                      columns={column.children!}
                    />
                  )
                )}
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