import { DataTableElementProps } from "../types";

/**
 * Root table element component.
 *
 * Provides base styling and structure for the table layout.
 *
 * @param props.children - Table content (thead, tbody, etc.)
 * @returns Styled table element
 */
export const DataTableElement = ({ children }: DataTableElementProps) => {
  return <table className="w-full min-w-0.5 text-left border-collapse">{children}</table>;
};
