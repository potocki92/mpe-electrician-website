"use client";

/**
 * Propsy pojedynczego segmentu progress bara kroku.
 */
interface ProgressSegmentProps {
  isActive: boolean;
}

/**
 * Pojedynczy segment progress bara (aktywny/nieaktywny).
 */
export const ProgressSegment = ({ isActive }: ProgressSegmentProps) => (
  <div
    className={`h-2 flex-1 mx-1 rounded-full transition-colors duration-300 ${
      isActive ? "bg-yellow-500" : "bg-white/10"
    }`}
  />
);
