"use client";
import {
  Eye,
  FileDown,
  Paperclip,
  Mail,
  Calendar,
  Edit3,
  Tags,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { GenericMobileList } from "@/components/genericMobileList/GenericMobileList";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/helpers/classnames";
import { Lead } from "@/types/types";

import { LeadStatusSelect } from "./LeadStatusSelect";

interface LeadListProps {
  leads: Lead[];
  onStatusChange: (id: string, status: string) => Promise<void>;
  onEdit?: (lead: Lead) => void;
  onDelete?: (id: string) => Promise<void>;
}

export const LeadList = ({
  leads,
  onStatusChange,
  onEdit,
  onDelete,
}: LeadListProps) => {
  const [view, setView] = useState<"active" | "archived">("active");

  const filteredLeads = leads.filter((l) =>
    view === "active" ? l.status !== "archived" : l.status === "archived",
  );

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("pl-PL", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex bg-muted/20 p-1 rounded-lg w-fit border border-white/5">
        <Button
          variant={view === "active" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setView("active")}
        >
          Aktywne ({leads.filter((l) => l.status !== "archived").length})
        </Button>
        <Button
          variant={view === "archived" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setView("archived")}
        >
          Archiwum ({leads.filter((l) => l.status === "archived").length})
        </Button>
      </div>

      <GenericMobileList
        data={filteredLeads}
        headerLabels={{ left: "Dane Klienta", right: "Data" }}
        renderMain={(lead) => {
          const isNew = lead.status === "new" || lead.status === "pending";
          return (
            <div className="relative space-y-1">
              {isNew && (
                <div className="absolute -left-3 top-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                </div>
              )}
              <div
                className={cn(
                  "font-bold text-sm",
                  isNew ? "text-yellow-500" : "text-white/90",
                )}
              >
                {lead.name}
              </div>
              <div className="flex flex-col gap-0.5 text-xs text-white/50">
                <div className="flex items-center gap-1.5 italic">
                  <Mail className="w-3 h-3" />
                  <span className="truncate max-w-37.5">{lead.email}</span>
                </div>
              </div>
            </div>
          );
        }}
        renderSecondary={(lead) => (
          <div className="flex flex-col items-end gap-1 text-[10px] text-white/30">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(lead.created_at)}
            </div>
            {lead.file_url && <Paperclip className="w-3 h-3 text-blue-400" />}
          </div>
        )}
        renderActions={(lead) => (
          <div className="flex flex-wrap items-center justify-between gap-2 w-full mt-2 pt-2 border-t border-white/5">
            <div onClick={(e) => e.stopPropagation()}>
              <LeadStatusSelect
                status={lead.status}
                onStatusChange={(newStatus) =>
                  onStatusChange(lead.id, newStatus)
                }
              />
            </div>
            <div className="flex items-center gap-1">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-white/60 hover:text-yellow-500"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit?.(lead);
                }}
              >
                <Edit3 className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-white/60 hover:text-red-500"
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm("Usunąć to zgłoszenie permanentnie?"))
                    onDelete?.(lead.id);
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
        renderExpanded={(lead) => <LeadDetailsCard lead={lead} isMobile />}
      />
    </div>
  );
};

function LeadDetailsCard({ lead }: { lead: Lead; isMobile?: boolean }) {
  return (
    <div
      className={cn(
        "relative bg-[#0f0f0f]/80 border-y border-white/5 overflow-hidden p-6 mt-2 rounded-xl",
        (lead.status === "new" || lead.status === "pending") &&
          "border-yellow-500/20 shadow-[inset_0_0_20px_rgba(234,179,8,0.05)]",
      )}
    >
      <div className="flex flex-col gap-6 w-full">
        {lead.service_type && lead.service_type.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-400/60">
              <Tags className="w-3 h-3" />
              <span className="text-[9px] font-black uppercase tracking-widest">
                Usługi
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lead.service_type.map((s, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className="bg-white/5 border-white/10 text-[10px]"
                >
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-yellow-500/60">
            <div className="h-px w-4 bg-yellow-500/30" />
            <span className="text-[9px] font-black uppercase tracking-widest">
              Wiadomość
            </span>
          </div>
          <p className="text-sm text-white/80 leading-relaxed pl-4 border-l border-white/10 italic">
            {lead.message || "Brak treści."}
          </p>
        </div>

        {lead.file_url && (
          <div className="pt-4 border-t border-white/5">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-md">
                  <Paperclip className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-[10px] font-bold text-white/40 uppercase">
                  Dokumentacja / Zdjęcie
                </span>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 text-[10px]"
                  asChild
                >
                  <a href={lead.file_url} target="_blank" rel="noreferrer">
                    <Eye className="w-3 h-3 mr-1" /> Podgląd
                  </a>
                </Button>
                <Button
                  size="sm"
                  className="h-8 text-[10px] bg-yellow-600 hover:bg-yellow-500"
                  asChild
                >
                  <a href={lead.file_url} download>
                    <FileDown className="w-3 h-3 mr-1" /> Pobierz
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
