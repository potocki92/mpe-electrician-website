"use client";

import { Lock } from "lucide-react";

import { FooterAdminLink } from "./subcomponents/footer-admin-link";

/**
 * Komponent pomocniczy `FooterCopy`.
 *
 * Wyświetla informację o prawach autorskich z dynamicznie wyliczanym rokiem.
 *
 * @returns Element JSX reprezentujący treść praw autorskich.
 */
const FooterCopy = () => {
  const currentYear = new Date().getFullYear();
  return (
    <p className="text-xs text-muted-foreground text-center sm:text-left">
      &copy; {currentYear} <strong>MPE Electrician</strong>. All rights
      reserved.
    </p>
  );
};

/**
 * Komponent pomocniczy `FooterAdmin`.
 *
 * Renderuje link do panelu administracyjnego wraz z ikoną kłódki.
 *
 * @returns Element JSX reprezentujący link do panelu administracyjnego.
 */
const FooterAdmin = () => (
  <div className="flex items-center gap-2">
    <Lock className="h-3 w-3 text-muted-foreground/40" />
    <FooterAdminLink href="/admin">Admin Panel</FooterAdminLink>
  </div>
);

/**
 * Komponent `FooterBottomBar`.
 *
 * Dolna część stopki zawierająca sekcję copyright
 * oraz odnośnik do panelu administracyjnego.
 *
 * Funkcje:
 * - responsywny układ (kolumna na małych ekranach, wiersz od `sm`),
 * - oddzielenie od głównej zawartości stopki górną linią,
 * - zachowanie spójnych odstępów i wyrównania elementów.
 *
 * @returns Element JSX reprezentujący dolny pasek stopki.
 */
export const FooterBottomBar = () => (
  <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
    <FooterCopy />
    <FooterAdmin />
  </div>
);
