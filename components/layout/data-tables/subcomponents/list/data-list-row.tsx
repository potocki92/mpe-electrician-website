import { memo, MouseEvent, KeyboardEvent } from "react";

import { BaseDataRow } from "@/components/layout/data-tables/types/base-types";
import { DataColumn } from "@/components/layout/data-tables/types/columns-types";
import { useDataListContext } from "@/components/layout/data-tables/utils/data-list-context";
import { cn } from "@/lib/utils";

interface DataListRowProps<T extends BaseDataRow> {
  row: T;
  isLast: boolean;
}

const DataListRowInner = <T extends BaseDataRow>({
  row,
  isLast,
}: DataListRowProps<T>) => {
  const {
    currentExpandedId,
    handleToggleExpand,
    mainColumn,
    secondaryColumn,
    actionColumn,
    renderSubComponent,
    canExpand,
  } = useDataListContext<T>();

  const isExpanded = currentExpandedId === row.id;

  /**
   * Profesjonalne rozwiązanie błędu indeksowania:
   * 1. Sprawdzamy czy kolumna istnieje.
   * 2. Wykorzystujemy render() jeśli jest dostępny (rekomendowane).
   * 3. Rzutujemy key jako keyof T tylko gdy mamy pewność, że istnieje.
   */
  const renderCellValue = (
    column: DataColumn<T> | undefined,
    isMainColumn = false,
  ) => {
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
        "group relative border-b bg-white/5 backdrop-blur-xl transition-colors hover:bg-white/8",
        isLast && "border-0",
      )}
    >
      <div
        role={canExpand ? "button" : undefined}
        tabIndex={canExpand ? 0 : undefined}
        aria-expanded={isExpanded}
        onClick={() => canExpand && handleToggleExpand(row.id)}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex flex-col justify-between items-start gap-3 p-4 outline-none",
          "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40",
          canExpand && "cursor-pointer",
        )}
      >
        {/* Kontener na Górną Część (Nazwa + Cena) */}
        <div className="w-full flex justify-between items-start gap-3">
          {/* Kolumna Główna (Nazwa usługi) */}
          <div className="flex-1 text-base font-semibold tracking-tight text-white">
            {renderCellValue(mainColumn, true)}
          </div>

          {/* Kolumna Drugorzędna (Cena) */}
          {secondaryColumn && (
            <div className="text-right text-base font-bold text-yellow-500 shrink-0">
              {renderCellValue(secondaryColumn)}
            </div>
          )}
        </div>
        {/* Kolumna Akcji */}
        {actionColumn?.render && (
          <div
            className="flex justify-end w-full"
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
