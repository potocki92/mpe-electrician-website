import { useMemo } from "react";

import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { generateColumnsFromData } from "@/lib/utils/generateColumnFromData";

import { DataList } from "../list/DataList";
import { DataTable } from "../table/DataTable";
import { ResponsiveDataGridProps } from "../types/grid.types";

/**
 * Responsive data grid organism.
 *
 * Automatically switches between table (desktop)
 * and list (mobile) representations.
 *
 * @template T Row object type
 */
export const ResponsiveDataGrid = <T extends { id: string | number }>({
  data,
  columns,
  renderSubComponent,
  mobileBreakpoint
}: ResponsiveDataGridProps<T>) => {
  const defaultDesktop = useBreakpoint("md");
  const customDesktop = useMediaQuery(
    `(min-width: ${mobileBreakpoint ?? 768}px)`
  );

  const isDesktop = mobileBreakpoint ? customDesktop : defaultDesktop;

  const resolvedColumns = useMemo(() => columns ?? (data[0] ? generateColumnsFromData(data[0]) : []), [columns, data]);

  if (!data.length || !resolvedColumns.length) {
    return <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-10 text-muted-foreground">
      <p className="text-sm">Brak danych do wyświetlenia</p>
    </div>;
  }

  return isDesktop ? (
    <DataTable
      data={data}
      columns={resolvedColumns}
      renderSubComponent={renderSubComponent}
    />
  ) : (
    <DataList
      data={data}
      columns={resolvedColumns}
      renderSubComponent={renderSubComponent}
    />
  );
};
