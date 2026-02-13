import { ReactNode } from "react";

interface DataTableBodyProps {
  children: ReactNode;
}

export const DataTableBody = ({ children }: DataTableBodyProps) => {
  return <tbody>{children}</tbody>;
}
