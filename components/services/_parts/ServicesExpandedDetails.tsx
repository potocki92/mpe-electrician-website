"use client";
import { ServicesMpeStandards } from "./ServicesMpeStandards";

export const ServicesExpandedDetails = ({
  description,
}: {
  description: string;
}) => (
  <div itemProp="description" className="p-3 rounded-lg bg-black/40 border border-white/5 text-sm text-white/70 space-y-3">
    <div className="flex-1 space-y-3">
      <h4 className="text-[10px] uppercase text-white/30 mb-1 font-bold">
        Opis:
      </h4>
      <p className="leading-relaxed text-xs">{description}</p>
    </div>
    <div className="pt-2 border-t border-white/5">
      <ServicesMpeStandards />
    </div>
  </div>
);
