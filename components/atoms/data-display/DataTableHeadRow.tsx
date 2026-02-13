import { ReactNode } from "react";

interface DataTableHeadRowProps {
  children: ReactNode;
}

export const DataTableHeadRow = ({ children }: DataTableHeadRowProps) => {
  return <tr className="bg-muted/40">{children}</tr>;
}
