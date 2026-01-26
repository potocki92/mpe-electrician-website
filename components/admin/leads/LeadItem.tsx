"use client";

import { useState } from "react";
import {
  Trash2,
  ArchiveRestore,
  Calendar,
  MessageSquare,
  ImageIcon,
  FileText,
  Eye,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadItemProps } from "@/types/types";
import { LeadBadge } from "./LeadBadge";
import { LeadStatusSelect } from "./LeadStatusSelect";
import { LeadContactInfo } from "./LeadContactInfo";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function LeadItem({
  lead,
  isArchivedView,
  onStatusChange,
}: LeadItemProps) {
  const [showAttachment, setShowAttachment] = useState(false);
  const isPdf = lead.file_url?.toLowerCase().endsWith(".pdf");
  const fileName = lead.file_url?.split("/").pop() || "Załącznik";

  // Funkcja do wymuszenia pobierania (jeśli przeglądarka na to pozwala)
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation(); // Zapobiega otwarciu modala przy kliknięciu w ikonę pobierania
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-6 hover:shadow-md transition-all group">
      {/* --- GÓRNA BELKA --- */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{lead.name}</h3>
            <LeadBadge date={lead.created_at} />
          </div>
          <div className="flex flex-wrap gap-2">
            {lead.service_type.map((service, i) => (
              <span
                key={i}
                className="text-[10px] uppercase font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-md border border-primary/20"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 bg-background/50 p-1.5 rounded-xl border border-border">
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
                className="cursor-pointer h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                onClick={() => onStatusChange(lead.id, "archived")}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer h-9 px-4 font-bold text-xs uppercase tracking-wider"
              onClick={() => onStatusChange(lead.id, "new")}
            >
              <ArchiveRestore className="w-4 h-4 mr-2" /> Przywróć
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* --- DANE KONTAKTOWE --- */}
        <LeadContactInfo phone={lead.phone} email={lead.email} />

        {lead.preferred_date && (
          <div className="flex items-center gap-2 text-sm text-yellow-500 font-medium bg-yellow-500/5 p-3 rounded-xl border border-yellow-500/10 w-fit">
            <Calendar className="w-4 h-4" />
            Preferowany termin: {lead.preferred_date}
          </div>
        )}

        {/* --- WIADOMOŚĆ --- */}
        {lead.message && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
              <MessageSquare className="w-3 h-3" /> Wiadomość
            </div>
            <p className="text-sm leading-relaxed text-foreground/80 bg-muted/30 p-4 rounded-xl italic border border-border/40">
              "{lead.message}"
            </p>
          </div>
        )}

        {/* --- SEKCJA ZAŁĄCZNIKA (UKRYTA / WYSUWANA) --- */}
        <div className="pt-2 border-t border-border/50">
          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                lead.file_url && setShowAttachment(!showAttachment)
              }
              disabled={!lead.file_url}
              className={cn(
                "flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors",
                lead.file_url
                  ? "text-muted-foreground hover:text-primary cursor-pointer"
                  : "text-muted-foreground/40 cursor-not-allowed",
              )}
            >
              <div className="flex items-center gap-1.5">
                <ImageIcon className="w-3 h-3" />
                ZAŁĄCZNIK
              </div>
              {lead.file_url ? (
                showAttachment ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )
              ) : (
                <span className="normal-case font-medium ml-2 text-[10px] opacity-70">
                  (Brak załącznika)
                </span>
              )}
            </button>
          </div>

          {showAttachment && lead.file_url && (
            <div className="mt-3 animate-in fade-in slide-in-from-top-2 duration-200 flex flex-wrap gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <button className="cursor-pointer flex items-center gap-3 p-2 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-all max-w-[280px] group/btn">
                    <div className="h-8 w-8 rounded bg-background flex items-center justify-center border border-border shadow-sm group-hover/btn:border-primary/50 transition-colors">
                      {isPdf ? (
                        <FileText className="w-4 h-4 text-red-500" />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="text-[11px] font-medium truncate text-foreground pr-2">
                        {fileName}
                      </p>
                      <p className="text-[9px] text-muted-foreground flex items-center gap-1 uppercase tracking-tighter">
                        <Eye className="w-3 h-3" /> Podgląd
                      </p>
                    </div>
                  </button>
                </DialogTrigger>

                <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] flex flex-col">
                  <DialogHeader>
                    <DialogTitle className="flex items-center justify-between mr-8">
                      <span className="text-sm font-semibold truncate max-w-[150px] md:max-w-none">
                        {fileName}
                      </span>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="h-8"
                        >
                          <a
                            href={lead.file_url}
                            download={fileName}
                            onClick={handleDownload}
                          >
                            <Download className="w-3 h-3 mr-2" />
                            Pobierz
                          </a>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="h-8 hidden sm:flex"
                        >
                          <a
                            href={lead.file_url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <ExternalLink className="w-3 h-3 mr-2" />
                            Pełny ekran
                          </a>
                        </Button>
                      </div>
                    </DialogTitle>
                  </DialogHeader>

                  <div className="flex-1 overflow-auto bg-muted/10 rounded-md border border-border p-1 mt-2 min-h-[300px] flex items-center justify-center">
                    {isPdf ? (
                      <iframe
                        src={`${lead.file_url}#toolbar=0`}
                        className="w-full h-[60vh] md:h-[70vh] rounded"
                        title="Podgląd PDF"
                      />
                    ) : (
                      <img
                        src={lead.file_url}
                        alt="Załącznik"
                        className="max-w-full max-h-[70vh] object-contain rounded"
                      />
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Dodatkowy przycisk bezpośredniego pobierania obok kafelka */}
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 px-3 border-border bg-muted/30 hover:bg-primary/10 hover:text-primary transition-colors"
                asChild
              >
                <a href={lead.file_url} download={fileName}>
                  <Download className="w-4 h-4" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
