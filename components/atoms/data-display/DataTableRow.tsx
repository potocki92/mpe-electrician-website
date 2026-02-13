import { ReactNode } from "react";

interface DataTableRowProps {
  children: ReactNode;
}

export const DataTableRow = ({ children }: DataTableRowProps) => {
  return (
    <tr className="hover:bg-muted/40 transition-colors">
      {children}
    </tr>
  );
}
