"use client";
import { X } from "lucide-react";
import { ReactNode } from "react";

import { MultiStepContactForm } from "@/components/features/contact/contact_form";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

export const ContactDialog = ({
  open,
  onOpenChange,
  children,
}: ContactDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      {/* Pełny ekran */}
      <DialogContent
        showCloseButton={false}
        className="w-screen h-[90vh] flex flex-col p-0 gap-0"
      >
        <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-50">
          <X className="h-6 w-6" />
          <span className="sr-only">Zamknij</span>
        </DialogClose>
        <DialogHeader className="py-5 border-b border-white/10">
          <DialogTitle>Kontakt</DialogTitle>
          <DialogDescription>Zostaw dane – oddzwonimy</DialogDescription>
        </DialogHeader>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-2 sm:px-6">
          <MultiStepContactForm />
        </div>

        <DialogFooter className="pt-4" />
      </DialogContent>
    </Dialog>
  );
};
