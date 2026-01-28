import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ColumnDef } from "./types";

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  renderSubComponent?: (item: T) => React.ReactNode;
  getRowClassName?: (item: T) => string;
  getRowProps?: (item: T) => React.HTMLAttributes<HTMLTableRowElement>;
}

export const DataTable = <T extends { id: string | number }>({
  data,
  columns,
  renderSubComponent,
  getRowClassName,
  getRowProps,
}: DataTableProps<T>) => {
  const [expandedId, setExpandedId] = useState<T["id"] | null>(null);

  const handleRowClick = (item: T) => {
    if (!renderSubComponent) return;
    setExpandedId(expandedId === item.id ? null : item.id);
  };

  return (
    <div className="hidden md:block overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl">
      <table className="w-full text-left border-collapse">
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
        <tbody className="divide-y divide-white/5">
          {data.length > 0 ? (
            data.map((item) => {
              const isExpanded = expandedId === item.id;

              return (
                <React.Fragment key={item.id}>
                  <tr
                    onClick={() => handleRowClick(item)}
                    {...(getRowProps ? getRowProps(item) : {})}
                    className={cn(
                      "group transition-all duration-300 hover:bg-white/5",
                      renderSubComponent && "cursor-pointer",
                      getRowClassName?.(item),
                    )}
                  >
                    {columns.map((col, colIndex) => (
                      <td
                        key={colIndex}
                        className={cn("p-6", col.cellClassName)}
                      >
                        {col.render
                          ? col.render(item, isExpanded)
                          : col.accessorKey
                            ? String(item[col.accessorKey])
                            : "-"}
                      </td>
                    ))}
                  </tr>

                  {isExpanded && renderSubComponent && (
                    <tr className="bg-white/2">
                      <td
                        colSpan={columns.length}
                        className="p-8 text-white/70 animate-in fade-in slide-in-from-top-2 duration-300"
                      >
                        {renderSubComponent(item)}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="p-10 text-center text-white/20 italic"
              >
                Brak rekordów do wyświetlenia
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
