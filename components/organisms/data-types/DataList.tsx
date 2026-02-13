import { DataColumn, BaseRow } from "../molecules/types";
import { DataListContainer } from "@/components/atoms/DataListContainer";
import { ListRowRenderer } from "../molecules/ListRowRenderer";

interface Props<T extends BaseRow> {
  data: T[];
  columns: DataColumn<T>[];
}

export function DataList<T extends BaseRow>({
  data,
  columns,
}: Props<T>) {
  return (
    <DataListContainer>
      {data.map((row) => (
        <ListRowRenderer
          key={row.id}
          row={row}
          columns={columns}
        />
      ))}
    </DataListContainer>
  );
}
