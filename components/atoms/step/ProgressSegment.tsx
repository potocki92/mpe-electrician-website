"use client"
interface ProgressSegmentProps {
  isActive: boolean;
}

export const ProgressSegment = ({ isActive }: ProgressSegmentProps) => {
  return (
    <div
      className={`h-2 flex-1 mx-1 rounded-full transition-colors duration-300 ${
        isActive ? "bg-yellow-500" : "bg-white/10"
      }`}
    />
  );
};
