"use client"

interface DataTableBodyProps {
  children: React.ReactNode;
}

/**
 * Sekcja `<tbody>` dla composable API tabeli.
 */
export const TableDataBody = ({ children }: DataTableBodyProps) => {
  return <tbody className="divide-y divide-white/5">{children}</tbody>;
};
