import { ReactNode } from "react";

interface HeroStatItemProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export const HeroStatItem = ({ icon, value, label }: HeroStatItemProps) => {
  return (
    <div className="flex items-center justify-start gap-4 px-8 py-4 md:py-2">
      <div className="shrink-0 text-yellow-500">
        {icon}
      </div>
      <div className="text-left">
        <div className="text-2xl font-bold text-yellow-500 leading-none mb-1">
          {value}
        </div>
        <p className="text-sm text-white/60 font-medium whitespace-nowrap">
          {label}
        </p>
      </div>
    </div>
  );
};