"use client";
import { LucideIcon } from "lucide-react";

interface TrustItemProps {
  icon: LucideIcon;
  label: string;
  iconColor: string;
}

export const StepTrustItem = ({ icon: Icon, label, iconColor }: TrustItemProps) => (
  <div className="flex items-center gap-1.5 opacity-40">
    <Icon className={`w-3 h-3 ${iconColor}`} />
    <span className="text-[10px] uppercase font-semibold tracking-tight text-white">
      {label}
    </span>
  </div>
);
