"use client"
interface DataTableBodyProps {
  children: React.ReactNode;
}

export const TableDataBody = ({ children }: DataTableBodyProps) => {
  return <tbody className="divide-y divide-white/5">{children}</tbody>;
};
