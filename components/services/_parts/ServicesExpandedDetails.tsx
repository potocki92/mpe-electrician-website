"use client";
import { ServicesMpeStandards } from "./ServicesMpeStandards";

export const ServicesExpandedDetails = ({
  description,
}: {
  description: string;
}) => (
  <div itemProp="description" className="flex gap-8 items-start">
    <div className="flex-1 space-y-3">
      <h4 className="text-white font-bold uppercase text-xs tracking-widest">
        Co obejmuje ta usługa?
      </h4>
      <p className="text-sm leading-relaxed">{description}</p>
    </div>
    <div className="w-64 p-4 rounded-xl bg-black/40 border border-white/5">
      <ServicesMpeStandards />
    </div>
  </div>
);
