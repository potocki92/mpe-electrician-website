"use client";
import { ReactNode } from "react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { MultiStepContactForm } from "../contact-form/MultiStepContactForm";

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
      <DialogContent className="w-screen h-[90vh] p-6 flex flex-col">
        <DialogHeader>
          <DialogTitle>Kontakt</DialogTitle>
          <DialogDescription>Zostaw dane – oddzwonimy</DialogDescription>
        </DialogHeader>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto no-scrollbar mt-4 px-2 sm:px-6">
          <MultiStepContactForm />
        </div>

        <DialogFooter className="pt-4" />
      </DialogContent>
    </Dialog>
  );
};
