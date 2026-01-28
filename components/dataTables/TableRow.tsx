import React from "react";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@/types/types";

interface TableRowProps<T> {
  item: T;
  columns: ColumnDef<T>[];
  isExpanded: boolean;
  onRowClick: () => void;
  renderSubComponent?: (item: T) => React.ReactNode;
  getRowClassName?: string | ((item: T) => string);
  getRowProps?: (item: T) => React.HTMLAttributes<HTMLTableRowElement>;
}

export const TableRow = <T extends { id: string | number }>({
  item,
  columns,
  isExpanded,
  onRowClick,
  renderSubComponent,
  getRowClassName,
  getRowProps,
}: TableRowProps<T>) => {
  const dynamicClassName =
    typeof getRowClassName === "function"
      ? getRowClassName(item)
      : getRowClassName;
  return (
    <React.Fragment>
      <tr
        onClick={onRowClick}
        {...(getRowProps ? getRowProps(item) : {})}
        className={cn(
          "group transition-all duration-300 hover:bg-white/5",
          renderSubComponent && "cursor-pointer",
          dynamicClassName,
        )}
      >
        {columns.map((col, idx) => (
          <td key={idx} className={cn("p-6", col.cellClassName)}>
            {col.render
              ? col.render(item, isExpanded)
              : col.accessorKey
                ? String(item[col.accessorKey as keyof T])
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
};
