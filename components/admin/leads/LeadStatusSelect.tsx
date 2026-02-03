"use client";

import { LeadStatus } from "@/types/types";

interface LeadStatusSelectProps {
  status: LeadStatus;
  onStatusChange: (status: LeadStatus) => void;
}

export function LeadStatusSelect({
  status,
  onStatusChange,
}: LeadStatusSelectProps) {
  return (
    <select
      value={status}
      onChange={(e) => onStatusChange(e.target.value as LeadStatus)}
      className="text-sm px-3 py-1 rounded-lg border border-border bg-background cursor-pointer focus:ring-2 focus:ring-primary outline-none"
    >
      <option value="new">Nowy</option>
      <option value="contacted">Skontaktowano</option>
      <option value="completed">Zakończone</option>
    </select>
  );
}
