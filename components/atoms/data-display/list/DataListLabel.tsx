import { DataListLabelProps } from "../types";

/**
 * Label component for mobile list item.
 *
 * Displays field name in uppercase muted style.
 *
 * @param props.children - Label text
 * @returns Styled label element
 */
export const DataListLabel = ({ children }: DataListLabelProps) => {
  return (
    <div className="text-xs uppercase font-semibold text-muted-foreground">
      {children}
    </div>
  );
}