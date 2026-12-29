"use client";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useContactServiceLogic } from "@/hooks/contact";
import { CommonFieldProps } from "@/types/types";
import { FieldWrapper } from "../layout/form/subcomponents/field/wrapper";

export const ServiceSelect = ({ name, label, hint }: CommonFieldProps) => {
  const { packages, singles, selectedServices, handleSelect } = useContactServiceLogic();
  const [expanded, setExpanded] = useState(true);
  const renderItem = (item: { id: string; title: string }) => {
    const selected = selectedServices.includes(item.id);
    return <button key={item.id} type="button" aria-pressed={selected}
      onClick={() => handleSelect(item.id)}
      className={"flex items-center justify-between gap-3 w-full rounded-lg border p-3 text-left text-sm min-h-11 touch-manipulation transition-colors " +
        (selected ? "border-yellow-500 bg-yellow-500/10 text-yellow-400" : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10")}>
      <span>{item.title}</span>
      <span className={"shrink-0 flex items-center justify-center w-5 h-5 rounded border " + (selected ? "border-yellow-500 bg-yellow-500 text-black" : "border-white/30")}>
        {selected && <Check className="h-4 w-4" />}
      </span>
    </button>;
  };
  return <FieldWrapper name={name} label={label} hint={hint}>
    <div id={name} data-field-name={name} className="space-y-2">
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}
        className="flex items-center justify-between gap-2 w-full rounded-lg p-3 border border-white/10 bg-white/5 text-sm text-left">
        <span>{selectedServices.length ? "Wybrano: " + selectedServices.length : "Wybierz zakres prac"}</span>
        <ChevronDown className={"h-4 w-4 shrink-0 transition-transform " + (expanded ? "rotate-180" : "")} />
      </button>
      {expanded && <div className="space-y-3">
        {packages.length > 0 && <div className="space-y-2">
          <p className="text-xs font-medium text-white/60">Instalacje i remonty (jeden pakiet)</p>
          {packages.map(renderItem)}
        </div>}
        {singles.length > 0 && <div className="space-y-2">
          <p className="text-xs font-medium text-white/60">Pojedyncze prace (możesz wybrać kilka)</p>
          {singles.map(renderItem)}
        </div>}
        {!packages.length && !singles.length && <p className="text-sm text-white/60">Nie możesz znaleźć usługi? Opisz zlecenie w kolejnym kroku.</p>}
      </div>}
    </div>
  </FieldWrapper>;
};
