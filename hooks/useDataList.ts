import { useState, useCallback, useMemo } from "react";

import { BaseDataRow } from "@/components/organisms/data-display/types/base.types";
import { DataColumn } from "@/components/organisms/data-display/types/columns.types";

/**
 * Konfiguracja hooka `useDataList`.
 */
interface UseDataListProps<T extends BaseDataRow> {
  columns?: DataColumn<T>[];
  expandedId?: T["id"] | null;
  onExpandedChange?: (id: T["id"] | null) => void;
}

/**
 * Dostarcza logikę mobilnej listy danych:
 * - kontrolowane/niekontrolowane rozwijanie elementów,
 * - mapowanie kolumn do wariantów (`main`, `secondary`, `action`),
 * - etykiety nagłówków dla widoku compact.
 */
export const useDataList = <T extends BaseDataRow>({
  columns = [],
  expandedId: controlledExpandedId,
  onExpandedChange,
}: UseDataListProps<T>) => {
  const [localExpandedId, setLocalExpandedId] = useState<T["id"] | null>(null);

  const isControlled = controlledExpandedId !== undefined;
  const currentExpandedId = isControlled ? controlledExpandedId : localExpandedId;

  /**
   * Przełącza rozwinięcie elementu listy.
   */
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

  /**
   * Zwraca kolumnę dopasowaną do wariantu mobilnego.
   */
  const getColumnByVariant = useCallback(
    (variant: "main" | "secondary" | "action") =>
      columns.find((c) => c.meta?.mobile?.variant === variant),
    [columns],
  );

  const { mainColumn, secondaryColumn, actionColumn } = useMemo(() => {
    const main = getColumnByVariant("main") ?? columns[0];
    const secondary = getColumnByVariant("secondary") ?? columns[1];
    const action =
      getColumnByVariant("action") ??
      columns.find((c) => !!c.render && c !== main && c !== secondary);

    return {
      mainColumn: main,
      secondaryColumn: secondary,
      actionColumn: action,
    };
  }, [columns, getColumnByVariant]);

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
