import { ReactNode } from "react";

interface HeroStatItemProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export const HeroStatItem = ({ icon, value, label }: HeroStatItemProps) => {
  return (
    <div className="flex items-center justify-start gap-4 px-6 py-5 group hover:bg-white/2 transition-colors h-full">
      <div className="shrink-0 p-3 rounded-xl text-yellow-500 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      
      <div className="flex flex-col justify-center min-w-0">
        <span className="text-[17px] font-bold tracking-tight text-white leading-tight truncate">
          {value}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-widest text-yellow-500/80 mt-1 italic whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  );
};