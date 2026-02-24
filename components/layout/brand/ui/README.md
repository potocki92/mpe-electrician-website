## Biblioteka UI Brand

Minimalny, animowany i kompozycyjny zestaw komponentów identyfikacji wizualnej dla projektów React/Next.js.
Biblioteka została przygotowana w TypeScript, Tailwind CSS, Next/Image oraz Motion.

## Spis treści
- [Przegląd](#przegląd)
- [Instalacja](#instalacja)
- [Struktura](#struktura)
- [Komponenty](#komponenty)
  - [BrandLogo](#brandlogo)
  - [BrandSeparator](#brandseparator)
  - [BrandText](#brandtext)
- [Przykład kompozycji](#przykład-kompozycji)
- [Personalizacja](#personalizacja)
- [Licencja](#licencja)

## Przegląd

System brandu opiera się na podejściu atomowym:

- `BrandLogo`
- `BrandSeparator`
- `BrandText`

Każdy komponent jest:

- w pełni typowany (TypeScript),
- udokumentowany (JSDoc),
- stylowany z użyciem Tailwind CSS,
- gotowy na animacje (`motion`),
- zgodny z zasadami dostępności.

Komponenty są celowo małe i kompozycyjne, dzięki czemu można je łatwo wykorzystać m.in. w:

- navbarze,
- stopce,
- sidebarze,
- sekcjach hero.

## Instalacja

1. Skopiuj folder `brand` do projektu:

```bash
src/components/brand
```

2. Upewnij się, że wymagane zależności są zainstalowane:

```bash
npm install motion tailwindcss
```

lub

```bash
yarn add motion tailwindcss
```

**Next.js** jest wymagany dla `next/image`.

## Struktura

```text
brand/
├─ brand-logo.tsx        # Animowany komponent logo
├─ brand-separator.tsx   # Dekoracyjny separator
├─ brand-text.tsx        # Dwuliniowy tekst marki
└─ index.ts              # Eksport komponentów
```

## Komponenty

### BrandLogo

- **Props**
  - `className?: string`
- **Opis**
  Wyświetla logo firmy (`next/image`) z delikatną animacją hover opartą o Motion.

### BrandSeparator

- **Props**: brak
- **Opis**
  Dekoracyjny pionowy separator pomiędzy elementami brandu (np. logo i tekstem).

### BrandText

- **Props**: brak
- **Opis**
  Dwuliniowa, typograficzna reprezentacja nazwy marki.

## Przykład kompozycji

```tsx
<div className="group flex items-center gap-3">
  <BrandLogo />
  <BrandSeparator />
  <BrandText />
</div>
```

## Personalizacja

Możesz łatwo modyfikować:

- grafikę logo w `BrandLogo`,
- parametry animacji hover,
- skalę i styl typografii w `BrandText`,
- grubość i kolor separatora,
- tokeny motywu Tailwind (`primary`, `muted-foreground`).

## Licencja

Licencja MIT.
