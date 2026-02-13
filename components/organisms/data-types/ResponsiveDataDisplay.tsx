import { useBreakpoint } from "@/hooks/useBreakpoint";
import { DataTable } from "./DataTable";
import { DataList } from "./DataList";
import { ResponsiveDataDisplayProps } from "./types";

/**
 * Responsive data rendering component.
 *
 * @template T Row object type
 */
export function ResponsiveDataDisplay<T extends { id: string | number }>({
  data,
}: ResponsiveDataDisplayProps<T>) {
  const isDesktop = useBreakpoint(768);

  if (!data.length) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No data available.
      </div>
    );
  }

  return isDesktop ? (
    <DataTable data={data} />
  ) : (
    <DataList data={data} />
  );
}