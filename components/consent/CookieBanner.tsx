"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useConsent } from "@/context/ConsentContext";

/**
 * Baner zgody na cookies / analitykę (RODO).
 *
 * Wyświetla się dopóki użytkownik nie podejmie decyzji. Po akceptacji lub odrzuceniu
 * wybór jest zapamiętywany (localStorage), a baner znika. Analityka (własna, Vercel,
 * GTM) startuje wyłącznie po akceptacji.
 */
export const CookieBanner = () => {
  const { hasDecided, accept, decline } = useConsent();

  if (hasDecided) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Zgoda na pliki cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 p-4 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Używamy plików cookies i narzędzi analitycznych, aby ulepszać działanie
          strony. Szczegóły znajdziesz w{" "}
          <Link
            href="/polityka-prywatnosci"
            className="font-medium underline underline-offset-4 hover:text-foreground"
          >
            Polityce prywatności
          </Link>
          .
        </p>
        <div className="flex w-full shrink-0 gap-2 sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={decline}
            className="flex-1 sm:flex-none"
          >
            Odrzuć
          </Button>
          <Button
            size="sm"
            onClick={accept}
            className="flex-1 sm:flex-none"
          >
            Akceptuję
          </Button>
        </div>
      </div>
    </div>
  );
};
