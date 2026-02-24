"use client"
import { cn } from "@/lib/utils";
import { ColumnDef } from "@/types/types";

interface TableHeadProps<T> {
  columns: ColumnDef<T>[];
}

/**
 * Nagłówek tabeli oparty o definicję kolumn.
 */
export const TableHead = <T,>({ columns }: TableHeadProps<T>) => (
  <thead>
    <tr className="border-b border-white/10 bg-black/40">
      {columns.map((col, index) => (
        <th
          key={index}
          className={cn(
            "p-6 text-xs uppercase tracking-widest text-white/50",
            col.className,
          )}
        >
          {col.header}
        </th>
      ))}
    </tr>
  </thead>
);
