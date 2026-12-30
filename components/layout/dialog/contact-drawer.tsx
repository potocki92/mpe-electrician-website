"use client";
import { Check, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { UniversalButton } from "@/components/UniversalButton";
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

import { trackEvent } from "@/lib/analytics/client/event.client";

import { bindContactViewport } from "./contact-viewport";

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
    <Drawer repositionInputs={false} open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>

      <DrawerContent className="contact-sheet h-[95dvh] p-0 gap-0 overflow-hidden group/contact data-[vaul-drawer-direction=bottom]:mt-0 data-[vaul-drawer-direction=bottom]:max-h-[95dvh]">
        <DrawerHeader className="relative border-b border-white/10 shrink-0 py-5 text-center group-data-[compact]/contact:py-2.5">
          <DrawerTitle>Kontakt</DrawerTitle>
          <DrawerDescription className="group-data-[compact]/contact:sr-only">Opisz zlecenie i zostaw kontakt</DrawerDescription>

          <DrawerClose className="absolute right-4 top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none z-50">
            <X className="h-6 w-6" />
            <span className="sr-only">Zamknij</span>
          </DrawerClose>
        </DrawerHeader>

        {/* Przewijana zawartość */}
        <div
          ref={bindContactViewport}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-2 sm:px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] [&_textarea]:text-base [&_textarea]:transition-colors group-data-[compact]/contact:[&_textarea]:min-h-24 group-data-[compact]/contact:[&_textarea]:max-h-32"
        >
          <MultiStepContactForm renderSuccess={(reset) => (
            <div data-contact-confirmation className="mx-auto max-w-sm px-4 pt-6 text-center">
              <div role="status">
                <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-400/10 ring-1 ring-emerald-400/25">
                  <Check aria-hidden="true" className="size-7 text-emerald-400" strokeWidth={2.5} />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">Dziękuję za zgłoszenie!</h3>
                <p className="mx-auto mt-2 max-w-[32ch] text-sm leading-6 text-muted-foreground">
                  Skontaktuję się z Tobą, żeby ustalić szczegóły i termin prac.
                </p>
              </div>
              <DrawerClose asChild>
                <UniversalButton type="button" fullWidth className="mt-6 min-h-12 rounded-xl">
                  Zamknij
                </UniversalButton>
              </DrawerClose>
              <UniversalButton type="button" fullWidth variant="ghost" onClick={reset}
                className="mt-1 min-h-11 font-medium text-muted-foreground">
                Wyślij kolejne zapytanie
              </UniversalButton>
            </div>
          )} />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

