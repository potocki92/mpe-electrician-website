interface DataTableTableProps {
  children: React.ReactNode;
}

export const DataTableTable = ({ children }: DataTableTableProps) => {
  return (
    <table className="w-full min-w-0.5 text-left border-collapse">
      {children}
    </table>
  );
};
