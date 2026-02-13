import { useBreakpoint } from "@/hooks/useBreakpoint";
import { DataTable } from "./DataTable";
import { DataList } from "./DataList";

export function ResponsiveDataGrid<T extends { id: string | number }>({
  data,
  columns,
}: {
  data: T[];
  columns: any[];
}) {
  const isDesktop = useBreakpoint("md"); // min-width 768px

  if (!data.length) {
    return <div className="p-8 text-center text-muted-foreground">No data</div>;
  }

  return isDesktop ? (
    <DataTable data={data} columns={columns} />
  ) : (
    <DataList data={data} columns={columns} />
  );
}
