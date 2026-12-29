import { useMemo } from "react";

import { generateColumnsFromData } from "@/components/layout/data-tables/utils/generate-columns-from-data";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useMediaQuery } from "@/hooks/useMediaQuery";

import { DataList } from "../list/data-list";
import { DataTable } from "../table/data-table";
import { ResponsiveDataGridProps } from "../../types/grid-types";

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
  mobileBreakpoint,
}: ResponsiveDataGridProps<T>) => {
  const defaultDesktop = useBreakpoint("md");
  const customDesktop = useMediaQuery(`(min-width: ${mobileBreakpoint ?? 768}px)`);

  const isDesktop = mobileBreakpoint ? customDesktop : defaultDesktop;

  const resolvedColumns = useMemo(
    () => columns ?? (data[0] ? generateColumnsFromData(data[0]) : []),
    [columns, data],
  );

  if (!data.length || !resolvedColumns.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-10 text-muted-foreground">
        <p className="text-sm">Brak danych do wyświetlenia</p>
      </div>
    );
  }

  return isDesktop ? (
    <DataTable data={data} columns={resolvedColumns} renderSubComponent={renderSubComponent} />
  ) : (
    <DataList data={data} columns={resolvedColumns} renderSubComponent={renderSubComponent} />
  );
};