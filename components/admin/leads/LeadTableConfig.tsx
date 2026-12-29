"use client";

import { Trash2, Paperclip, User, Edit2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ColumnDef, Lead } from "@/types/types";

import { LeadBadge } from "./LeadBadge";

export const getLeadColumns = (
  onStatusChange: (id: string, status: string) => void,
): ColumnDef<Lead>[] => [
  {
    header: "Klient",
    className: "pl-8",
    cellClassName: "pt-2",
    render: (lead, isExpanded) => (
      <div className="w-max h-10 flex items-center gap-4">
        <div
          className={cn(
            "relative rounded-full flex items-center justify-center border transition-all duration-500",
            isExpanded
              ? "border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]"
              : "border-white/10 bg-white/5",
          )}
        >
          <User
            className={cn(
              "w-5 h-5",
              isExpanded ? "text-yellow-500" : "text-white/40",
            )}
          />
          {lead.status === "new" && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-[#0a0a0a] animate-pulse" />
          )}
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-white tracking-tight">
            {lead.name}
          </span>
          <LeadBadge date={lead.created_at} />
        </div>
      </div>
    ),
  },
  {
    header: "Usługi",
    render: (lead) => (
      <div className="w-max flex flex-col flex-wrap gap-1.5">
        {(lead.service_names ?? lead.service_type).map((s, i) => (
          <span
            key={i}
            className="px-2 py-0.5 rounded-md bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-bold uppercase tracking-wider"
          >
            {s}
          </span>
        ))}
      </div>
    ),
  },
  {
    header: "Kontakt",
    render: (lead) => (
      <div className="space-y-0.5">
        <div className="text-sm text-white/80 font-medium">{lead.email}</div>
        <div className="text-xs text-white/40">{lead.phone}</div>
      </div>
    ),
  },
  {
    header: "Termin",
    render: (lead) => (
      <div className="w-max flex flex-col italic">
        <span className="text-yellow-500 text-xs font-bold">
          {lead.preferred_date || (lead.timeline ? { asap: "Jak najszybciej", this_month: "W tym miesiącu", flexible: "Elastycznie", quote_only: "Tylko wycena" }[lead.timeline] : "Nieokreślony")}
        </span>
      </div>
    ),
  },
  {
    header: "Plik",
    className: "text-center",
    render: (lead) =>
      lead.file_url ? (
        <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
          <Paperclip className="w-4 h-4" />
        </div>
      ) : (
        <span className="text-white/5">-</span>
      ),
  },
  {
    header: "Akcje",
    className: "w-[120px] pr-8 text-right",
    render: (lead) => (
      <div className="flex items-center justify-end gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full hover:bg-yellow-500/10 hover:text-yellow-500"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <Edit2 className="w-4 h-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full hover:bg-destructive/10 hover:text-destructive"
          onClick={(e) => {
            e.stopPropagation();
            onStatusChange(lead.id, "archived");
          }}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  },
];
