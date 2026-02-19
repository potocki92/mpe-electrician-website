import { useState, useCallback, useMemo } from "react";

import { BaseDataRow } from "@/components/organisms/data-display/types/base.types";
import { DataColumn } from "@/components/organisms/data-display/types/columns.types";

interface UseDataListProps<T extends BaseDataRow> {
  columns?: DataColumn<T>[];
  expandedId?: T["id"] | null;
  onExpandedChange?: (id: T["id"] | null) => void;
}

export const useDataList = <T extends BaseDataRow>({
  columns = [],
  expandedId: controlledExpandedId,
  onExpandedChange,
}: UseDataListProps<T>) => {
  const [localExpandedId, setLocalExpandedId] = useState<T["id"] | null>(null);

  const isControlled = controlledExpandedId !== undefined;
  const currentExpandedId = isControlled
    ? controlledExpandedId
    : localExpandedId;

  const handleToggleExpand = useCallback(
    (id: T["id"]) => {
      const newExpandedId = currentExpandedId === id ? null : id;
      if (!isControlled) {
        setLocalExpandedId(newExpandedId);
      }
      onExpandedChange?.(newExpandedId);
    },
    [currentExpandedId, isControlled, onExpandedChange],
  );

  const getColumnByVariant = useCallback(
    (variant: "main" | "secondary" | "action") =>
      columns.find((c) => c.meta?.mobile?.variant === variant),
    [columns],
  );

  const { mainColumn, secondaryColumn, actionColumn } = useMemo(
    () => ({
      mainColumn: getColumnByVariant("main"),
      secondaryColumn: getColumnByVariant("secondary"),
      actionColumn: getColumnByVariant("action"),
    }),
    [getColumnByVariant],
  );

  const headerLabels = useMemo(
    () => ({
      left: mainColumn?.header ?? "",
      right: secondaryColumn?.header ?? "",
    }),
    [mainColumn, secondaryColumn],
  );

  return {
    currentExpandedId,
    handleToggleExpand,
    mainColumn,
    secondaryColumn,
    actionColumn,
    headerLabels,
  };
};
