"use client"
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Lead } from "@/types/types";

interface LeadEditDialogProps {
  lead: Lead | null;
  onClose: () => void;
  onSave: () => void;
}

export const LeadEditDialog = ({
  lead,
  onClose,
  onSave,
}: LeadEditDialogProps) => {
  if (!lead) return null;

  return (
    <Dialog open={!!lead} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-zinc-950 border-white/10 text-white shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Edytuj zgłoszenie:{" "}
            <span className="text-yellow-500">{lead.name}</span>
          </DialogTitle>
          <DialogDescription className="text-zinc-500">
            ID: {lead.id}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {/* Tutaj możesz wstawić docelowy formularz (AdminLeadForm) */}
          <div className="p-8 border border-dashed border-white/10 rounded-lg text-center text-zinc-500">
            Formularz edycji danych kontaktowych i notatek
          </div>
        </div>

        <div className="flex gap-3 justify-end mt-4">
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-white hover:bg-white/10"
          >
            Anuluj
          </Button>
          <Button
            onClick={onSave}
            className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold"
          >
            Zapisz zmiany
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
