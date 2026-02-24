import {
  DataHeaderCell,
  DataTableHead,
  DataTableHeadRow,
} from "@/components/layout/data-tables/primitives/table";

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
    <DataTableHead>
      <DataTableHeadRow>
        {columns.map((col) => (
          <DataHeaderCell key={col.key} className={col.headerClassName}>
            {col.header}
          </DataHeaderCell>
        ))}
      </DataTableHeadRow>
    </DataTableHead>
  );
};
