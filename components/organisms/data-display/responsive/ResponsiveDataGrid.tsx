import { useBreakpoint } from "@/hooks/useBreakpoint";
import { ResponsiveDataGridProps } from "../types";
import { DataTable } from "@/components/organisms/data-display/table";
import { DataList } from "@/components/organisms/data-display/list";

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
}: ResponsiveDataGridProps<T>) => {
  const isDesktop = useBreakpoint("md");

  if (!data.length) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No data
      </div>
    );
  }

  return isDesktop ? (
    <DataTable data={data} columns={columns} />
  ) : (
    <DataList data={data} columns={columns} />
  );
}