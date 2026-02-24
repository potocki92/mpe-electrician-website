"use client";

import { Brand } from "../brand";

/**
 * Komponent `FooterBrandInfo`.
 *
 * Sekcja marki wyświetlana w stopce. Prezentuje blok brandowy oraz
 * krótki opis działalności firmy.
 *
 * Funkcje:
 * - renderuje komponent `Brand` (ukryty na małych ekranach),
 * - wyświetla opis firmy w czytelnej typografii,
 * - utrzymuje spójne odstępy i ograniczoną szerokość tekstu.
 *
 * @returns Element JSX reprezentujący sekcję marki w stopce.
 */
export const FooterBrandInfo = () => (
  <div className="space-y-6">
    <Brand className="hidden md:flex" />
    <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
      Profesjonalne usługi elektryczne na Dolnym Śląsku. Gwarantujemy
      bezpieczeństwo i niemieckie standardy wykonania.
    </p>
  </div>
);
