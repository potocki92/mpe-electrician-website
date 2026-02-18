import { memo, MouseEvent, KeyboardEvent } from "react";

import { BaseDataRow } from "@/components/organisms/data-display/types/base.types";
import { DataColumn } from "@/components/organisms/data-display/types/columns.types";
import { useDataListContext } from "@/context/DataListContext";
import { cn } from "@/lib/utils";

interface DataListRowProps<T extends BaseDataRow> {
  row: T;
  isLast: boolean;
}

const DataListRowInner = <T extends BaseDataRow>({ row, isLast }: DataListRowProps<T>) => {
  const { 
    currentExpandedId, 
    handleToggleExpand, 
    mainColumn, 
    secondaryColumn, 
    actionColumn, 
    renderSubComponent,
    canExpand 
  } = useDataListContext<T>();

  const isExpanded = currentExpandedId === row.id;

  /**
   * Profesjonalne rozwiązanie błędu indeksowania:
   * 1. Sprawdzamy czy kolumna istnieje.
   * 2. Wykorzystujemy render() jeśli jest dostępny (rekomendowane).
   * 3. Rzutujemy key jako keyof T tylko gdy mamy pewność, że istnieje.
   */
  const renderCellValue = (column: DataColumn<T> | undefined, isMainColumn = false) => {
    if (!column) return null;

    if (column.render) {
      return column.render(row, isMainColumn ? isExpanded : undefined);
    }

    // Rozwiązanie błędu: Sprawdzamy czy key istnieje i rzutujemy go na klucz obiektu T
    if (column.key) {
      const value = row[column.key as keyof T];
      return value != null ? String(value) : "-";
    }

    return "-";
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (canExpand && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      handleToggleExpand(row.id);
    }
  };

  // Zapobiega triggerowaniu rozwijania wiersza przy klikaniu w akcje (np. przyciski)
  const handleActionInteraction = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
  };

  return (
    <div 
      className={cn(
        "group relative border-b bg-white/5 backdrop-blur-xl transition-colors hover:bg-white/[0.08]", 
        isLast && "border-0"
      )}
    >
      <div
        role={canExpand ? "button" : undefined}
        tabIndex={canExpand ? 0 : undefined}
        aria-expanded={isExpanded}
        onClick={() => canExpand && handleToggleExpand(row.id)}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex justify-between items-start gap-3 p-4 outline-none",
          "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40",
          canExpand && "cursor-pointer"
        )}
      >
        {/* Kolumna Główna (Main) */}
        <div className="flex-1 text-sm font-medium tracking-tight">
          {renderCellValue(mainColumn, true)}
        </div>

        {/* Kolumna Drugorzędna (Secondary) */}
        {secondaryColumn && (
          <div className="text-right text-sm text-white/60 shrink-0">
            {renderCellValue(secondaryColumn)}
          </div>
        )}

        {/* Kolumna Akcji */}
        {actionColumn?.render && (
          <div 
            className="shrink-0 ml-2" 
            onClick={handleActionInteraction}
            onKeyDown={handleActionInteraction}
          >
            {actionColumn.render(row, isExpanded)}
          </div>
        )}
      </div>

      {/* Panel Rozwijany */}
      {isExpanded && renderSubComponent && (
        <div 
          className="px-4 pb-4 animate-in fade-in slide-in-from-top-1 duration-200"
          role="region"
        >
          {renderSubComponent(row)}
        </div>
      )}
    </div>
  );
};

// Kluczowe dla zachowania generyków przy użyciu React.memo
export const DataListRow = memo(DataListRowInner) as typeof DataListRowInner;