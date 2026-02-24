import { createContext, useContext } from "react";

import { BaseDataRow } from "@/components/layout/data-tables/primitives/types";
import { DataColumn } from "@/components/layout/data-tables/subcomponents/types";

interface DataListContextValue<T extends BaseDataRow = any> {
  currentExpandedId: T["id"] | null;
  handleToggleExpand: (id: T["id"]) => void;
  mainColumn?: DataColumn<T>;
  secondaryColumn?: DataColumn<T>;
  actionColumn?: DataColumn<T>;
  renderSubComponent?: (row: T) => React.ReactNode;
  canExpand: boolean;
}

const DataListContext = createContext<DataListContextValue | null>(null);

/**
 * Hook dostępu do kontekstu listy mobilnej.
 */
export const useDataListContext = <T extends BaseDataRow>() => {
  const context = useContext(DataListContext);
  if (!context) throw new Error("DataListRow must be used within DataList");
  return context as DataListContextValue<T>;
};

/**
 * Provider kontekstu dla widoku `DataList`.
 */
export const DataListProvider = DataListContext.Provider;