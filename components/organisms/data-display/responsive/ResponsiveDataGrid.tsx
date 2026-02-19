import { useBreakpoint } from "@/hooks/useBreakpoint";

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
}: ResponsiveDataGridProps<T>) => {
  const isDesktop = useBreakpoint("md");

  if (!data.length) {
    return <div className="p-8 text-center text-muted-foreground">No data</div>;
  }

  return isDesktop ? (
    <DataTable
      data={data}
      columns={columns}
      renderSubComponent={renderSubComponent}
    />
  ) : (
    <DataList
      data={data}
      columns={columns}
      renderSubComponent={renderSubComponent}
    />
  );
};
