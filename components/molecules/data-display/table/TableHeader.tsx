import { DataColumn, BaseRow } from "../types";
import { DataTableHeadRow, DataHeaderCell } from "@/components/atoms/data-display/table";

/**
 * Renders table header row.
 *
 * @template T Row object type
 */
export const TableHeader = <T extends BaseRow>({
  columns,
}: {
  columns: DataColumn<T>[];
}) => {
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