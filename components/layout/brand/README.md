## Moduł Brand

Moduł `brand` dostarcza zestaw komponentów odpowiedzialnych za spójną prezentację identyfikacji wizualnej w aplikacji (logo, separator, tekst marki oraz ich kompozycja).

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Główne komponenty](#główne-komponenty)
- [Integracja](#integracja)

## Przegląd

Architektura modułu opiera się na kompozycji:

- `Brand` jest komponentem nadrzędnym składającym elementy UI,
- `BrandLogo`, `BrandSeparator`, `BrandText` to małe komponenty atomowe,
- całość jest łatwa do osadzenia w navbarze, stopce i innych sekcjach layoutu.

## Struktura

```text
brand/
├─ brand.tsx        # Główny komponent kompozycyjny
├─ types.ts         # Typy dla komponentu Brand
├─ index.ts         # Eksport publiczny
├─ README.md        # Ten dokument
└─ ui/
   ├─ brand-logo.tsx
   ├─ brand-separator.tsx
   ├─ brand-text.tsx
   ├─ index.ts
   └─ README.md
```

## Główne komponenty

- **Brand** — gotowy blok brandowy do użycia w layoucie.
- **BrandLogo** — logo oparte o `next/image` z subtelną animacją.
- **BrandSeparator** — dekoracyjny separator pionowy.
- **BrandText** — dwuliniowa typografia nazwy marki.

## Integracja

```tsx
import { Brand } from "@/components/layout/brand";

export function NavbarBrand() {
  return <Brand className="h-10" />;
}
```
