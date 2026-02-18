import { useState, useCallback, useMemo } from "react";

import { BaseDataRow } from "@/components/atoms/data-display/types";
import { DataListProps } from "@/components/organisms/data-display";

export const useDataList = <T extends BaseDataRow>({
  columns = [],
  expandedId: controlledExpandedId,
  onExpandedChange,
}: Pick<DataListProps<T>, "columns" | "expandedId" | "onExpandedChange">) => {
  const [localExpandedId, setLocalExpandedId] = useState<T["id"] | null>(null);
  
  const isControlled = controlledExpandedId !== undefined;
  const currentExpandedId = isControlled ? controlledExpandedId : localExpandedId;

  const handleToggleExpand = useCallback(
    (id: T["id"]) => {
      const newExpandedId = currentExpandedId === id ? null : id;
      if (!isControlled) {
        setLocalExpandedId(newExpandedId);
      }
      onExpandedChange?.(newExpandedId);
    },
    [currentExpandedId, isControlled, onExpandedChange]
  );

  // Optymalizacja: szukamy kolumn tylko gdy referencja 'columns' się zmieni
  const { mainColumn, secondaryColumn, actionColumn } = useMemo(() => {
    return {
      mainColumn: columns.find((c) => c.meta?.mobile?.variant === "main"),
      secondaryColumn: columns.find((c) => c.meta?.mobile?.variant === "secondary"),
      actionColumn: columns.find((c) => c.meta?.mobile?.variant === "action"),
    };
  }, [columns]);

  const headerLabels = useMemo(() => ({
    left: mainColumn?.header ?? "",
    right: secondaryColumn?.header ?? "",
  }), [mainColumn, secondaryColumn]);

  return {
    currentExpandedId,
    handleToggleExpand,
    mainColumn,
    secondaryColumn,
    actionColumn,
    headerLabels,
  };
};