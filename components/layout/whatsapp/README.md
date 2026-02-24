## Moduł WhatsApp

Moduł dostarcza mobilny, pływający przycisk kontaktu przez WhatsApp, zoptymalizowany pod kątem UX i wydajności.
Komponent jest gotowy do użycia w aplikacjach Next.js/React i bazuje na `motion`, hookach aplikacyjnych oraz Tailwind CSS.

## Spis treści
- [Przeznaczenie](#przeznaczenie)
- [Struktura](#struktura)
- [Jak działa komponent](#jak-działa-komponent)
- [Wymagania](#wymagania)
- [Przykład użycia](#przykład-użycia)

## Przeznaczenie

`WhatsAppButton` służy do szybkiego kontaktu z firmą na urządzeniach mobilnych. Przycisk:

- pojawia się z opóźnieniem po wejściu na stronę,
- automatycznie ukrywa się podczas widoczności sekcji kontaktowej,
- otwiera dedykowany link WhatsApp w nowej karcie.

## Struktura

```text
whatsapp/
├─ whats-app-button.tsx   # Główny komponent przycisku
├─ index.ts               # Eksport publiczny modułu
├─ ui/
│  ├─ whats-app-icon.tsx  # Ikona przycisku
│  ├─ whats-app-label.tsx # Etykieta tekstowa
│  └─ index.ts            # Eksport subkomponentów UI
└─ README.md              # Ten dokument
```

## Jak działa komponent

1. Po montażu uruchamiany jest timer (2 sekundy), po którym przycisk staje się widoczny.
2. `IntersectionObserver` monitoruje sekcję `#contact`.
3. Gdy sekcja kontaktu jest widoczna, przycisk jest ukrywany.
4. Przycisk renderuje się wyłącznie dla widoku mobilnego (`useIsMobile`).
5. Kliknięcie uruchamia `window.open(getLink(), "_blank")`.

## Wymagania

- `motion`
- `lucide-react`
- Tailwind CSS
- Hooki aplikacyjne:
  - `useIsMobile`
  - `useWhatsAppLink`

## Przykład użycia

```tsx
import { WhatsAppButton } from "@/components/layout/whatsapp";

export function Layout() {
  return (
    <>
      {/* zawartość strony */}
      <WhatsAppButton />
    </>
  );
}
```
