"use client";

import { DataListContainer } from "@/components/atoms/data-display/list";
import { DataListHeader } from "@/components/molecules/data-display/list/DataListHeader";
import { DataListRow } from "@/components/molecules/data-display/list/DataListRow";
import { DataListProvider } from "@/context/DataListContext";
import { useDataList } from "@/hooks/useDataList";

import { BaseDataRow } from "../types/base.types";
import { DataListProps } from "../types/grid.types";


export const DataList = <T extends BaseDataRow>({
  data,
  columns,
  renderSubComponent,
  expandedId,
  onExpandedChange,
}: DataListProps<T>) => {
  const { headerLabels, ...logic } = useDataList({ columns, expandedId, onExpandedChange });

  if (!data?.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-10 text-muted-foreground">
        <p className="text-sm">Brak danych do wyświetlenia</p>
      </div>
    );
  }

  return (
    <DataListProvider value={{ ...logic, renderSubComponent, canExpand: !!renderSubComponent }}>
      <div className="flex flex-col gap-3 md:hidden">
        <DataListHeader leftLabel={headerLabels.left} rightLabel={headerLabels.right} />
        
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