import { DataTableElementProps } from "@/components/organisms/data-display/types/base.types";

/**
 * Root table element component.
 *
 * Provides base styling and structure for the table layout.
 *
 * @param props.children - Table content (thead, tbody, etc.)
 * @returns Styled table element
 */
export const DataTableElement = ({ children }: DataTableElementProps) => {
  return <table className="w-full table-fixed text-left border-collapse min-w-full">{children}</table>;
};
