"use client";
import { Check, Plus, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { UniversalButton } from "@/components/UniversalButton";
import { Brand } from "@/components/layout/brand";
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
            <div data-contact-confirmation className="flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <Brand className="cursor-default" />
                <DrawerClose aria-label="Zamknij potwierdzenie" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 focus-visible:ring-2 focus-visible:ring-primary">
                  <X className="size-5" />
                </DrawerClose>
              </div>

              <div role="status" className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <div className="relative mb-7 grid size-20 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400 ring-8 ring-emerald-400/5 motion-safe:animate-in motion-safe:zoom-in-75 motion-safe:duration-300">
                  <Check aria-hidden="true" className="size-10" strokeWidth={2.5} />
                </div>
                <h3 className="text-balance text-[clamp(1.625rem,7.5vw,2rem)] font-bold leading-tight tracking-tight">
                  Dziękuję za zgłoszenie!
                </h3>
                <p className="mt-4 max-w-[32ch] text-pretty text-base leading-6 text-zinc-300">
                  Otrzymałem Twoje zapytanie. Skontaktuję się z Tobą, żeby ustalić szczegóły i termin prac.
                </p>
              </div>

              <div className="mx-auto w-full max-w-sm space-y-2">
                <DrawerClose asChild>
                  <UniversalButton type="button" fullWidth className="min-h-14 rounded-2xl text-base">
                    Wróć na stronę
                  </UniversalButton>
                </DrawerClose>
                <UniversalButton type="button" fullWidth variant="ghost" onClick={reset}
                  className="min-h-12 rounded-xl font-medium text-zinc-300">
                  <Plus aria-hidden="true" className="size-4" />
                  Wyślij kolejne zapytanie
                </UniversalButton>
              </div>
            </div>
          )} />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

