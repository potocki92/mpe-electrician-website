"use client";

import { Lock } from "lucide-react";

import { FooterAdminLink } from "./subcomponents";

/**
 * Komponenty pomocnicze (dawne atomy), które żyją tylko tutaj
 */
const FooterCopy = () => (
  <p className="text-xs text-muted-foreground text-center sm:text-left">
    &copy; {new Date().getFullYear()} <strong>MPE Electrician</strong>. Wszelkie prawa zastrzeżone.
  </p>
);

const FooterAdmin = () => (
  <div className="flex items-center gap-2">
    <Lock className="h-3 w-3 text-muted-foreground/40" />
    <FooterAdminLink href="/admin">
      Panel Administratora
    </FooterAdminLink>
  </div>
);

/**
 * Główny eksportowany Organizm (teraz po prostu komponent Layoutu)
 */
export const FooterBottomBar = () => {
  return (
    <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
      <FooterCopy />
      <FooterAdmin />
    </div>
  );
};
