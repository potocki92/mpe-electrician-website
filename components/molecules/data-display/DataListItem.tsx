import { DataListItemProps } from "./types";

/**
 * Mobile list item renderer.
 *
 * Shares the same schema as table.
 *
 * @template T Row type
 */
export function DataListItem<T extends { id: string | number }>({
  row,
  columns,
}: DataListItemProps<T>) {
  return (
    <div className="border rounded-lg p-4 shadow-sm space-y-2">
      {columns.map((column) => {
        const value = row[column.key];

        return (
          <div
            key={String(column.key)}
            className="flex justify-between text-sm"
          >
            <span className="font-medium text-muted-foreground">
              {column.header}
            </span>
            <span>
              {column.render ? column.render(row) : String(value)}
            </span>
          </div>
        );
      })}
    </div>
  );
}