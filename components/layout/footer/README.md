## Biblioteka komponentów Footer

Modułowy, responsywny i w pełni typowany system stopki dla projektów React/Next.js.
Biblioteka została przygotowana w TypeScript i Tailwind CSS oraz opisana za pomocą JSDoc, dzięki czemu jest łatwa w integracji, utrzymaniu i dalszym rozwoju.

## Spis treści
- [Przegląd](#przegląd)
- [Instalacja](#instalacja)
- [Struktura](#struktura)
- [Komponenty](#komponenty)
  - [FooterLayout](#footerlayout)
  - [FooterBrandInfo](#footerbrandinfo)
  - [FooterContactSection](#footercontactsection)
  - [FooterServicesSection](#footerservicessection)
  - [FooterBottomBar](#footerbottombar)
  - [FooterSection](#footersection)
  - [FooterListItem](#footerlistitem)
  - [ContactItem](#contactitem)
  - [FooterAdminLink](#footeradminlink)
  - [Footer](#footer)
- [Typy](#typy)
- [Przykład użycia](#przykład-użycia)
- [Personalizacja](#personalizacja)
- [Licencja](#licencja)

## Przegląd

System stopki składa się z modułowych organizmów i molekuł:

**Organizmy**: sekcje wysokiego poziomu, np. `FooterLayout`, `FooterBottomBar`, `FooterBrandInfo`, `FooterContactSection`, `FooterServicesSection`.

**Molekuły**: reużywalne elementy, np. `FooterSection`, `FooterListItem`, `ContactItem`, `FooterAdminLink`.

Wszystkie komponenty są typowane (TypeScript), udokumentowane (JSDoc), responsywne i dostępne, a do stylowania używają Tailwind CSS.

## Instalacja

**1. Skopiuj folder `footer` do projektu:**

```bash
src/components/footer
```

**2. Upewnij się, że masz zainstalowane Tailwind CSS oraz lucide-react:**

```bash
npm install tailwindcss lucide-react
```

lub

```bash
yarn add tailwindcss lucide-react
```

**3. Zaimportuj i użyj stopki w stronach Next.js.**

## Struktura

```text
footer/
├─ footer.constants.ts          # Dane linków i kontaktów w stopce
├─ footer.types.ts              # Interfejsy TypeScript dla komponentów
├─ footer-layout.tsx            # Organizm FooterLayout
├─ footer-bottom-bar.tsx        # Organizm FooterBottomBar
├─ footer-brand-info.tsx        # Organizm FooterBrandInfo
├─ footer-contact-section.tsx   # Organizm FooterContactSection
├─ footer-service-section.tsx   # Organizm FooterServicesSection
├─ subcomponents/
│  ├─ footer-section.tsx        # Molekuła FooterSection
│  ├─ footer-list-item.tsx      # Molekuła FooterListItem
│  ├─ footer-contact-item.tsx   # Molekuła ContactItem
│  ├─ footer-admin-link.tsx     # Molekuła FooterAdminLink
│  └─ README.md                 # Dokumentacja subkomponentów
└─ footer.tsx                   # Główne złożenie stopki
```

## Komponenty

### FooterLayout

- **Props**: `FooterLayoutProps`
- **Opis**: główny układ stopki. Przyjmuje sekcje `brand`, `content` i `bottomBar`.

### FooterBrandInfo

- **Props**: `FooterBrandInfoProps` (brak)
- **Opis**: wyświetla logo marki i opis firmy. Na mniejszych ekranach logo jest ukryte.

### FooterContactSection

- **Props**: `FooterContactSectionProps` (brak)
- **Opis**: renderuje elementy z `CONTACT_ITEMS` (telefon, e-mail, lokalizacja). Jeśli istnieje `href`, renderowany jest `<a>`, w przeciwnym razie `<div>`.

### FooterServicesSection

- **Props**: `FooterServicesSectionProps` (brak)
- **Opis**: prezentuje listę usług z `FOOTER_LINKS.services`, używając `FooterListItem`.

### FooterBottomBar

- **Props**: `FooterBottomBarProps` (brak)
- **Opis**: dolny pasek z informacją copyright oraz odnośnikiem do panelu administracyjnego.

### FooterSection

- **Props**: `FooterSectionProps`
  - `title: string` — nagłówek sekcji
  - `children: ReactNode` — zawartość sekcji
- **Opis**: uniwersalny kontener sekcji w stopce.

### FooterListItem

- **Props**: `FooterListItemProps`
  - `children: ReactNode` — treść elementu listy
- **Opis**: stylowany element listy używany w sekcjach stopki.

### ContactItem

- **Props**: `FooterContactItemProps`
  - `href?: string` — opcjonalny link tel/mailto
  - `icon: ComponentType<{ className?: string }>` — komponent ikony
  - `children: ReactNode` — treść wyświetlana użytkownikowi
- **Opis**: pojedynczy element kontaktowy z ikoną i linkiem/tekstem.

### FooterAdminLink

- **Props**: `FooterAdminLinkProps`
  - `href: string` — adres URL
  - `children: ReactNode` — tekst lub ikona linku
- **Opis**: mały link w wersalikach do panelu administracyjnego. Dodaje `rel="nofollow"`.

### Footer

- **Props**: brak
- **Opis**: komponent wysokiego poziomu, który składa `FooterLayout` z sekcją marki, treścią oraz dolnym paskiem.

## Typy

Wszystkie typy propsów znajdują się w `footer.types.ts`:

- `FooterLayoutProps` — `brand`, `content`, `bottomBar`
- `FooterBrandInfoProps` — obecnie puste
- `FooterContactSectionProps` — obecnie puste
- `FooterServicesSectionProps` — obecnie puste
- `FooterBottomBarProps` — obecnie puste
- `FooterSectionProps` — `title`, `children`
- `FooterListItemProps` — `children`
- `FooterContactItemProps` — `href?`, `icon`, `children`
- `FooterAdminLinkProps` — `href`, `children`

## Przykład użycia

```tsx
import { Footer } from "@/components/layout/footer";

export default function HomePage() {
  return (
    <div>
      {/* zawartość strony */}
      <Footer />
    </div>
  );
}
```

## Personalizacja

- Zmień **logo lub tekst marki** w `FooterBrandInfo`.
- Dodaj lub usuń **usługi** w `footer.constants.tsx`.
- Dodaj lub usuń **dane kontaktowe** w `CONTACT_ITEMS`.
- Stylowanie opiera się o **Tailwind CSS**, więc możesz łatwo dostosować kolory, odstępy i efekty interakcji.

## Licencja

Licencja MIT. Możesz dowolnie używać i modyfikować kod w projektach komercyjnych i prywatnych.
