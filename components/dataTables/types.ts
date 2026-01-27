import { ReactNode } from "react";

export type ColumnDef<T> = {
  header: ReactNode;
  accessorKey?: keyof T;
  render?: (item: T, isExpanded?: boolean) => React.ReactNode;
  className?: string;
  cellClassName?: string;
};
