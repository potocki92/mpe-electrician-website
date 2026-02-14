import { DataColumn, BaseRow } from "../types";

/**
 * Simple mobile list item renderer.
 *
 * Shares the same schema as table.
 */
export const DataListItem = <T extends BaseRow>({
  row,
  columns,
}: {
  row: T;
  columns: DataColumn<T>[];
}) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm space-y-2">
      {columns.map((column) => {
        const value = row[column.key];

        return (
          <div
            key={column.key}
            className="flex justify-between text-sm"
          >
            <span className="font-medium text-muted-foreground">
              {column.header}
            </span>
            <span>
              {column.render
                ? column.render(row)
                : String(value ?? "-")}
            </span>
          </div>
        );
      })}
    </div>
  );
}