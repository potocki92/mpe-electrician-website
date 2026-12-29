"use client";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { trackEvent } from "@/lib/analytics/client/event.client";
import { MultiStepContactForm } from "@/components/features/contact/contact_form";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui/drawer";

interface ContactDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

/**
 * Mobilny bottom-sheet z formularzem kontaktowym.
 *
 * - Wysuwany od dołu (vaul), z uchwytem i obsługą swipe-to-dismiss.
 * - Treść formularza jest przewijana niezależnie od gestu przeciągania —
 *   vaul zamyka sheet gestem tylko gdy zawartość jest przewinięta do góry,
 *   dzięki czemu scroll i pola formularza nie kolidują z przeciąganiem.
 */
export const ContactDrawer = ({
  open,
  onOpenChange,
  children,
}: ContactDrawerProps) => {
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open && !wasOpen.current) trackEvent({ event: "drawer_open", drawerId: "contact" });
    wasOpen.current = open;
  }, [open]);
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>

      <DrawerContent className="max-h-[95dvh] h-[95dvh] p-0 gap-0">
        <DrawerHeader className="relative border-b border-white/10 py-5 text-center">
          <DrawerTitle>Kontakt</DrawerTitle>
          <DrawerDescription>Opisz zlecenie i zostaw kontakt</DrawerDescription>

          <DrawerClose className="absolute right-4 top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none z-50">
            <X className="h-6 w-6" />
            <span className="sr-only">Zamknij</span>
          </DrawerClose>
        </DrawerHeader>

        {/* Przewijana zawartość */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-2 sm:px-6 pb-8">
          <MultiStepContactForm />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

