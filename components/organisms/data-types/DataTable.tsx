import { DataTableProps } from "./types";
import { DataRow } from "@/components/molecules/data-display/DataRow";
import { DataTableHead } from "@/components/molecules/data-display/DataTableHead";
import { generateSchema } from "./generateSchema";

/**
 * Desktop table renderer.
 *
 * @template T Row type
 */
export function DataTable<T extends { id: string | number }>({
  data,
  columns,
}: DataTableProps<T>) {
  if (!data.length) return null;

  const resolvedColumns = columns ?? generateSchema(data[0]);

  return (
    <table className="w-full hidden md:table border-collapse">
      <DataTableHead columns={resolvedColumns} />
      <tbody>
        {data.map((row) => (
          <DataRow
            key={row.id}
            row={row}
            columns={resolvedColumns}
          />
        ))}
      </tbody>
    </table>
  );
}