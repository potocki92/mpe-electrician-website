"use client";
import { Check } from "lucide-react";

export const ServicesMpeStandards = () => (
  <>
    <p className="text-[10px] uppercase text-white/40 mb-2">Standard MPE:</p>
    <ul className="text-xs space-y-2">
      <li className="flex items-center gap-2">
        <Check className="w-3 h-3 text-yellow-500" /> Porządek po pracy
      </li>
      <li className="flex items-center gap-2">
        <Check className="w-3 h-3 text-yellow-500" /> Uzgodniony zakres montażu
      </li>
    </ul>
  </>
);
