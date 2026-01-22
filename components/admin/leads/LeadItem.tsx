"use client";

import { Trash2, ArchiveRestore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lead } from "@/types/types";
import { LeadBadge } from "./LeadBadge";
import { LeadStatusSelect } from "./LeadStatusSelect";
import { LeadContactInfo } from "./LeadContactInfo";

interface LeadItemProps {
  lead: Lead;
  isArchivedView: boolean;
  onStatusChange: (id: string, status: string) => void;
}

export function LeadItem({
  lead,
  isArchivedView,
  onStatusChange,
}: LeadItemProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-4 hover:shadow-sm transition-shadow">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{lead.name}</h3>
            <LeadBadge date={lead.created_at} />
          </div>
          <p className="text-sm text-muted-foreground">{lead.service_type}</p>
        </div>

        <div className="flex items-center gap-2">
          {!isArchivedView ? (
            <>
              <LeadStatusSelect
                status={lead.status}
                onStatusChange={(newStatus) =>
                  onStatusChange(lead.id, newStatus)
                }
              />
              <Button
                variant="ghost"
                size="sm"
                className="cursor-pointer text-destructive hover:bg-destructive/10"
                onClick={() => onStatusChange(lead.id, "archived")}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer"
              onClick={() => onStatusChange(lead.id, "new")}
            >
              <ArchiveRestore className="w-4 h-4 mr-2" /> Przywróć
            </Button>
          )}
        </div>
      </div>

      <LeadContactInfo phone={lead.phone} email={lead.email} />

      {lead.message && (
        <div className="text-sm p-3 bg-muted/30 rounded-lg text-muted-foreground italic border-l-2 border-primary/30">
          "{lead.message}"
        </div>
      )}
    </div>
  );
}
