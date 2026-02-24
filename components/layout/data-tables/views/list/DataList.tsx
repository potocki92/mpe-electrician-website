"use client";

import { DataListContainer } from "@/components/layout/data-tables/primitives/list";
import { DataListHeader } from "@/components/layout/data-tables/subcomponents/list/DataListHeader";
import { DataListRow } from "@/components/layout/data-tables/subcomponents/list/DataListRow";
import { DataListProvider } from "@/context/DataListContext";
import { useDataList } from "@/hooks/useDataList";
import { generateColumnsFromData } from "@/lib/utils/generateColumnFromData";

import { BaseDataRow } from "../types/base.types";
import { DataListProps } from "../types/grid.types";


export const DataList = <T extends BaseDataRow>({
  data,
  columns,
  renderSubComponent,
  expandedId,
  onExpandedChange,
}: DataListProps<T>) => {
  const resolvedColumns = columns ?? (data[0] ? generateColumnsFromData(data[0]) : []);
  const { headerLabels, ...logic } = useDataList({
    columns: resolvedColumns,
    expandedId,
    onExpandedChange,
  })

  if (!data?.length || !resolvedColumns.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-10 text-muted-foreground">
        <p className="text-sm">Brak danych do wyświetlenia</p>
      </div>
    );
  }

  return (
    <DataListProvider value={{ ...logic, renderSubComponent, canExpand: !!renderSubComponent }}>
      <div className="flex flex-col gap-3">
        <DataListHeader 
          leftLabel={headerLabels.left} 
          rightLabel={headerLabels.right} />
        <DataListContainer>
          {data.map((row, index) => (
            <DataListRow 
              key={row.id} 
              row={row} 
              isLast={index === data.length - 1} 
            />
          ))}
        </DataListContainer>
      </div>
    </DataListProvider>
  );
};