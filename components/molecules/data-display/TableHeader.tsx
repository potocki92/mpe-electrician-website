import { DataColumn } from "./types";
import { DataTableHeadRow } from "@/components/atoms/DataTableHeadRow";
import { DataHeaderCell } from "@/components/atoms/DataHeaderCell";

interface Props<T> {
  columns: DataColumn<T>[];
}

export function TableHeader<T>({ columns }: Props<T>) {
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
