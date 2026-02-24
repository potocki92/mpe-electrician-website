import { FooterLayoutProps } from "./footer.types";

/**
 * Komponent `FooterLayout`.
 *
 * Główny kontener układu stopki. Odpowiada za rozmieszczenie sekcji marki,
 * treści oraz dolnego paska w spójnej, responsywnej strukturze.
 *
 * Funkcje:
 * - siatka responsywna: 1 kolumna na małych ekranach, 3 kolumny od `md`,
 * - centralny kontener z maksymalną szerokością i kontrolowanym paddingiem,
 * - możliwość wstrzykiwania gotowych sekcji przez propsy (`brand`, `content`, `bottomBar`).
 *
 * @returns Element JSX reprezentujący pełny układ stopki.
 */
export const FooterLayout = ({
  brand,
  content,
  bottomBar,
}: FooterLayoutProps) => (
  <footer className="bg-background border-t border-border">
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {brand}
        {content}
      </div>
      {bottomBar}
    </div>
  </footer>
);
