import { DataTableRowProps } from "@/components/organisms/data-display/types/base.types";

/**
 * Table row component.
 *
 * Represents a single `<tr>` element inside `<tbody>`.
 *
 * @param props.children - Table cells
 * @returns Table row element
 */
export const DataTableRow = ({ children, ...props }: DataTableRowProps) => {
  return (
    <tr
      {...props}
      className={`hover:bg-muted/40 transition-colors cursor-pointer ${props.className ?? ""}`}
    >
      {children}
    </tr>
  );
};
