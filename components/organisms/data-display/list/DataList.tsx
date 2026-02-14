import { DataListProps } from "../types";
import { DataListContainer } from "@/components/atoms/data-table/list";
import { ListRowRenderer } from "@/components/molecules/data-display/list";
import { generateColumnsFromData } from "@/lib/utils/generateColumnFromData";

/**
 * Mobile list organism.
 *
 * Renders data using stacked list layout
 * as an alternative to table representation.
 *
 * @template T Row object type
 */
export const DataList = <T extends { id: string | number }>({
  data,
  columns,
}: DataListProps<T>) => {
  if (!data.length) return null;

  const resolvedColumns = columns ?? generateColumnsFromData(data[0]);

  return (
    <DataListContainer>
      {data.map((row) => (
        <ListRowRenderer
          key={row.id}
          row={row}
          columns={resolvedColumns}
        />
      ))}
    </DataListContainer>
  );
}