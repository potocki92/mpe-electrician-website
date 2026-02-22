import { DataTableRowProps } from "@/components/organisms/data-display/types/base.types";
import { cn } from "@/lib/utils";

/**
 * Table row component.
 *
 * Represents a single `<tr>` element inside `<tbody>`.
 *
 * @param props.children - Table cells
 * @returns Table row element
 */
export const DataTableRow = ({ children, className, ...props }: DataTableRowProps) => {
  return (
    <tr
      {...props}
      className={cn(
        "transition-colors",
        props.onClick && "cursor-pointer hover:bg-muted/40",
        className
      )}
    >
      {children}
    </tr>
  );
};
