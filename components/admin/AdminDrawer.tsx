"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Drawer as Vaul } from "vaul";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AdminDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
  navigation?: ReactNode;
  scrollKey?: string;
  busy?: boolean;
  dirty?: boolean;
}

/** A mobile bottom drawer and a desktop right-hand workspace; no nested page scrolling. */
export function AdminDrawer({ open, onClose, title, description, children, footer, navigation, scrollKey, busy = false, dirty = false }: AdminDrawerProps) {
  const desktop = useMediaQuery("(min-width: 768px)");
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open && scrollRef.current) scrollRef.current.scrollTop = 0; }, [open, scrollKey]);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const requestClose = () => {
    if (busy) return;
    if (dirty && !window.confirm("Masz niezapisane zmiany. Zamknąć panel bez zapisywania?")) return;
    onClose();
  };

  return (
    <Vaul.Root open={open} direction={desktop ? "right" : "bottom"} handleOnly={!desktop}
      dismissible={!busy && !dirty} onOpenChange={next => { if (!next) requestClose(); }}>
      <Vaul.Portal>
        <Vaul.Overlay className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-[2px]" />
        <Vaul.Content
          className={cn("fixed z-[80] flex min-h-0 flex-col overflow-hidden border-border bg-background text-foreground shadow-2xl outline-none",
            desktop ? "inset-y-0 right-0 h-dvh w-full max-w-[620px] border-l" : "inset-x-0 bottom-0 h-[94dvh] max-h-[94dvh] rounded-t-[22px] border-t")}
          onOpenAutoFocus={event => {
            returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            event.preventDefault(); titleRef.current?.focus();
          }}
          onCloseAutoFocus={event => {
            if (returnFocus.current?.isConnected) { event.preventDefault(); returnFocus.current.focus(); }
          }}
          onEscapeKeyDown={event => { event.preventDefault(); requestClose(); }}
        >
          {!desktop && <Vaul.Handle preventCycle className="mx-auto mt-3 mb-1 !h-1.5 !w-11 shrink-0 rounded-full bg-muted-foreground/50" />}
          <header className="shrink-0 border-b border-border bg-card px-5 pt-4 pb-4 sm:px-7 sm:pt-6" data-vaul-no-drag>
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <Vaul.Title ref={titleRef} tabIndex={-1} className="break-words text-xl font-semibold tracking-tight outline-none sm:text-2xl">{title}</Vaul.Title>
                <Vaul.Description className="mt-1 break-words text-sm text-muted-foreground">{description}</Vaul.Description>
              </div>
              <Button type="button" variant="outline" size="icon-lg" aria-label="Zamknij panel" title="Zamknij" disabled={busy} onClick={requestClose} className="size-11 rounded-xl bg-background/50"><X className="size-5" /></Button>
            </div>
            {navigation && <div className="mt-4">{navigation}</div>}
          </header>
          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6" data-vaul-no-drag>
            {children}
          </div>
          {footer && <footer data-vaul-no-drag className="shrink-0 border-t border-border bg-card px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-4">{footer}</footer>}
        </Vaul.Content>
      </Vaul.Portal>
    </Vaul.Root>
  );
}
