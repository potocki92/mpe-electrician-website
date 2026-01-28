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
  expandMode?: "table" | "overlay"
}
export const TableRow = <T extends { id: string | number }>({
  item,
  columns,
  isExpanded,
  onRowClick,
  renderSubComponent,
  getRowClassName,
  getRowProps,
  expandMode = "table",
}: TableRowProps<T>) => {
  const dynamicClassName =
    typeof getRowClassName === "function"
      ? getRowClassName(item)
      : getRowClassName;

  return (
    <>
      <tr
        onClick={onRowClick}
        {...(getRowProps ? getRowProps(item) : {})}
        className={cn(
          "group transition-all duration-300 hover:bg-white/5",
          renderSubComponent && "cursor-pointer",
          dynamicClassName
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

      {/* TRYB 1: klasyczny colspan */}
      {isExpanded && renderSubComponent && expandMode === "table" && (
        <tr className="bg-white/2">
          <td
            colSpan={columns.length}
            className="p-8 animate-in fade-in slide-in-from-top-2 duration-300"
          >
            {renderSubComponent(item)}
          </td>
        </tr>
      )}

      {/* TRYB 2: overlay / admin */}
      {isExpanded && renderSubComponent && expandMode === "overlay" && (
        <tr>
          <td colSpan={columns.length} className="p-0">
            <div className="relative">
              <div
                className="
                  sticky left-0
                  w-screen
                  max-w-none
                  bg-[#0f0f0f]
                  border-y border-white/10
                "
                style={{
                  marginLeft: "calc(50% - 50vw)",
                  marginRight: "calc(50% - 50vw)",
                }}
              >
                {renderSubComponent(item)}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};
