import { DataHeaderCellProps } from "@/components/organisms/data-display/types/base.types";
import { cn } from "@/lib/utils";
/**
 * Atomic table header cell component.
 *
 * Represents a `<th>` element used inside table header rows.
 *
 * @param props.children - Header label
 * @returns Table header cell element
 */
export const DataHeaderCell = ({
  children,
  className,
  scope = "col",
  ...props
}: DataHeaderCellProps) => {
  return (
    <th
      scope={scope}
      className={cn(
        `p-6 text-xs uppercase tracking-widest text-white/50`,
        className,
      )}
      {...props}
    >
      {children}
    </th>
  );
};
