import { DataListProps } from "./types";
import { DataListItem } from "@/components/molecules/data-display/DataListItem";
import { generateSchema } from "./generateSchema";

/**
 * Mobile list renderer.
 *
 * @template T Row type
 */
export function DataList<T extends { id: string | number }>({
  data,
  columns,
}: DataListProps<T>) {
  if (!data.length) return null;

  const resolvedColumns = columns ?? generateSchema(data[0]);

  return (
    <div className="space-y-4 md:hidden">
      {data.map((row) => (
        <DataListItem
          key={row.id}
          row={row}
          columns={resolvedColumns}
        />
      ))}
    </div>
  );
}