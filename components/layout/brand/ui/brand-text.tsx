/**
 * Komponent `BrandText`.
 *
 * Dwuliniowa reprezentacja tekstowa nazwy marki,
 * wyświetlana obok logo.
 *
 * @returns Element JSX reprezentujący tekst marki.
 */
export const BrandText = () => (
  <div className="flex flex-col justify-center leading-none tracking-tight">
    <span className="text-[10px] font-bold uppercase text-muted-foreground/90">
      Instalacje
    </span>
    <span className="text-[13px] font-black uppercase text-primary">
      Elektryczne
    </span>
  </div>
);
