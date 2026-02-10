"use client"
import { Calendar } from "lucide-react";

import { formatDate } from "@/lib/utils";

export function LeadBadge({ date }: { date: string }) {
  return (
    <span className="text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full flex items-center gap-1">
      <Calendar className="w-3 h-3" />
      {formatDate(date)}
    </span>
  );
}
