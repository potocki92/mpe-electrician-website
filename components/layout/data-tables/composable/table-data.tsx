"use client"

interface DataTableTableProps {
  children: React.ReactNode;
}

/**
 * Bazowy element `<table>` dla composable API.
 */
export const TableData = ({ children }: DataTableTableProps) => {
  return <table className="w-full min-w-0.5 text-left border-collapse">{children}</table>;
};
