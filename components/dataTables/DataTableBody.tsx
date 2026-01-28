interface DataTableBodyProps {
  children: React.ReactNode;
}

export const DataTableBody = ({ children }: DataTableBodyProps) => {
  return <tbody className="divide-y divide-white/5">{children}</tbody>;
};
