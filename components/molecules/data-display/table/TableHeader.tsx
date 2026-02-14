import { DataColumn, BaseRow } from "../types";
import { DataTableHeadRow } from "@/components/atoms/DataTableHeadRow";
import { DataHeaderCell } from "@/components/atoms/DataHeaderCell";

/**
 * Renders table header row.
 *
 * @template T Row object type
 */
export function TableHeader<T extends BaseRow>({
  columns,
}: {
  columns: DataColumn<T>[];
}) {
  return (
    <thead>
      <DataTableHeadRow>
        {columns.map((col) => (
          <DataHeaderCell key={col.key} className={col.className}>
            {col.header}
          </DataHeaderCell>
        ))}
      </DataTableHeadRow>
    </thead>
  );
}