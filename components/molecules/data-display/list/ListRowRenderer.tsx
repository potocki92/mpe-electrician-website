import {
  DataListContainer,
  DataListLabel,
  DataListValue,
} from "@/components/atoms/data-display/list";

import { BaseRow, ListRowRendererProps } from "../types";

/**
 * Recursively renders mobile list representation of table data.
 *
 * Designed for responsive layouts where table-based
 * structures are not suitable.
 */
export const ListRowRenderer = <T extends BaseRow>({
  row,
  columns,
}: ListRowRendererProps<T>) => {
  return (
    <DataListContainer>
      {columns.map((column) => {
        const value = row[column.key];

        return (
          <div key={column.key}>
            <DataListLabel>{column.header}</DataListLabel>

            {column.children && value && typeof value === "object" ? (
              <div className="pl-4 border-l space-y-2">
                {(Array.isArray(value) ? value : [value]).map((nested) => (
                  <ListRowRenderer
                    key={(nested as BaseRow).id}
                    row={nested as BaseRow}
                    columns={column.children!}
                  />
                ))}
              </div>
            ) : (
              <DataListValue>
                {column.render
                  ? column.render(row)
                  : value != null
                    ? String(value)
                    : "-"}
              </DataListValue>
            )}
          </div>
        );
      })}
    </DataListContainer>
  );
};
