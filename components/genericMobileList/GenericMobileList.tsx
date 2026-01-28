import { useState } from "react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GenericMobileListProps<T> {
  data: T[];
  headerLabels?: { left: string; right: string };
  renderMain: (item: T, isExpanded: boolean) => ReactNode;
  renderSecondary?: (item: T) => ReactNode;
  renderActions?: (item: T) => ReactNode;
  renderExpanded?: (item: T) => ReactNode;
}

export const GenericMobileList = <T extends { id: string | number }>({
  data,
  headerLabels,
  renderMain,
  renderSecondary,
  renderActions,
  renderExpanded,
}: GenericMobileListProps<T>) => {
  const [expandedId, setExpandedId] = useState<T["id"] | null>(null);

  return (
    <div className="md:hidden flex gap-4 flex-col text-white">
      {headerLabels && (
        <div className="flex justify-between px-4 text-xs uppercase tracking-widest font-bold text-white/40 mb-2">
          <span>{headerLabels.left}</span>
          {renderSecondary && <span>{headerLabels.right}</span>}
        </div>
      )}

      <div className="rounded-xl border overflow-hidden  backdrop-blur-xl isolate">
        {data.map((item) => {
          const isExpanded = expandedId === item.id;
          const canExpand = !!renderExpanded;

          return (
            <div
              key={item.id}
              className={cn(
                "relative transition-all",
                "border-b bg-white/5 backdrop-blur-xl last:border-0",
              )}
            >
              <div
                onClick={() =>
                  canExpand && setExpandedId(isExpanded ? null : item.id)
                }
                className={cn(
                  "p-4 flex flex-col gap-3",
                  canExpand && "cursor-pointer active:bg-white/3",
                )}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1">{renderMain(item, isExpanded)}</div>
                  {renderSecondary && (
                    <div className="text-right shrink-0">
                      {renderSecondary(item)}
                    </div>
                  )}
                </div>
                {renderActions && (
                  <div className="flex justify-end pt-2 border-t border-white/5 mt-1">
                    {renderActions(item)}
                  </div>
                )}
              </div>

              {isExpanded && renderExpanded && (
                <div className="px-4 pb-4 pt-0 animate-in fade-in slide-in-from-top-2 duration-300">
                  {renderExpanded(item)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
