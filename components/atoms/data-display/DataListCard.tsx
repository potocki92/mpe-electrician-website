import { ReactNode } from "react";

interface DataListCardProps {
  children: ReactNode;
}

export const DataListCard = ({ children }: DataListCardProps) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm space-y-3">
      {children}
    </div>
  );
}
