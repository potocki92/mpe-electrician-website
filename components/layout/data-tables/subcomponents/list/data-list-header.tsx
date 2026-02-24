/**
 * Nagłówek listy mobilnej zawierający etykiety lewej i prawej kolumny.
 */
import { memo } from "react";

interface DataListHeaderProps {
  leftLabel: React.ReactNode;
  rightLabel?: React.ReactNode;
}

const DataListHeaderComponent = ({ leftLabel, rightLabel }: DataListHeaderProps) => {
  if (!leftLabel && !rightLabel) return null;

  return (
    <div 
      className="flex justify-between px-4 text-xs uppercase tracking-widest font-bold text-white/40 mb-2"
      aria-hidden="true"
    >
      <span>{leftLabel}</span>
      {rightLabel && <span>{rightLabel}</span>}
    </div>
  );
};

export const DataListHeader = memo(DataListHeaderComponent);