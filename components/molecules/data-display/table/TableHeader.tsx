import { DataHeaderCell, DataTableHeadRow } from "@/components/atoms/data-display/table";

import { DataColumn, BaseRow } from "../types";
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
          <DataHeaderCell key={col.key}>
            {col.header}
          </DataHeaderCell>
        ))}
      </DataTableHeadRow>
    </thead>
  );
}