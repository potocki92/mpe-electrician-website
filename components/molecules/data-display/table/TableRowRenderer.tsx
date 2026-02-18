import { DataTableRow } from "@/components/atoms/data-display/table";
import { cn } from "@/lib/utils";

import { TableRowRendererProps } from "../types";

import { RecursiveDataCell } from "./RecursiveDataCell";

/**
 * Renders a single table row.
 *
 * Handles primitive values, custom render functions
 * and nested recursive column structures.
 */
export const TableRowRenderer = <T extends { id: string | number }>({
  row,
  columns,
  isExpanded,
  onRowClick,
  getRowClassName,
  renderSubComponent,
}: TableRowRendererProps<T>) => {
  
  console.log(getRowClassName);
  
  return (
    <>
      <DataTableRow
        onClick={onRowClick}
        className={cn(
          "group transition-all duration-300 hover:bg-white/5 cursor-pointer",
          renderSubComponent && "cursor-pointer"
        )}
      >
        {columns.map((column) => (
          <RecursiveDataCell
            key={column.key}
            row={row}
            column={column}
            isExpanded={isExpanded}
            getRowClassName={getRowClassName}
          />
        ))}
      </DataTableRow>

      {isExpanded && renderSubComponent && (
        <DataTableRow className="bg-white/2">
          <td
            colSpan={columns.length}
            className="p-8 animate-in fade-in slide-in-from-top-2 duration-300"
          >
            {renderSubComponent(row)}
          </td>
        </DataTableRow>
      )}
    </>
  );
};
