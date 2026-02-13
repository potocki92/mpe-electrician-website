import { ReactNode } from "react";

interface DataListContainerProps {
  children: ReactNode;
}

export const DataListContainer = ({ children }: DataListContainerProps) => {
  return <div className="space-y-4">{children}</div>;
}
