import { ReactNode } from "react";

export const DataTableElement = ({ children }: DataTableElementProps) => {
  return (
    <table className="w-full border-collapse text-sm">
      {children}
    </table>
  );
}
