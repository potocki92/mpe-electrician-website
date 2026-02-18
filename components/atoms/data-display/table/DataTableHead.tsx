import { DataTableHeadProps } from "@/components/organisms/data-display/types/base.types";

/**
 * Table head wrapper component.
 *
 * Represents the `<thead>` element.
 * Provides a dedicated abstraction layer for future extensions
 * such as sticky headers, shadow effects or accessibility enhancements.
 *
 * @param props.children - Header rows
 * @returns Table head element
 */
export const DataTableHead = ({ children }: DataTableHeadProps) => {
  return <thead>{children}</thead>;
};
