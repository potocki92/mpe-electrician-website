## Moduł Navbar

Warstwa `layout/navbar` zawiera pełną implementację nawigacji globalnej strony.
Po refaktorze moduł nie korzysta już z podziału atomic design (`atoms` / `molecules` / `organisms`) i ma jeden, spójny punkt wejścia.

## Struktura katalogu

```text
navbar/
├─ README.md
├─ index.ts
├─ navbar.tsx
├─ navbar_layout.tsx
├─ navbar_parts.ts
├─ navbar_contact_button.tsx
├─ navbar_desktop_list.tsx
├─ navbar_menu_toggle.tsx
├─ navbar_mobile_drawer.tsx
├─ navbar_mobile_link.tsx
├─ context/
│  └─ navbar_context.tsx
├─ types/
│  ├─ index.ts
│  └─ navbar_context_type.ts
└─ ui/
   ├─ index.ts
   ├─ navbar_logo.tsx
   └─ navbar_link.tsx
```

## Publiczne API

- `Navbar` – najważniejszy komponent wykorzystywany w projekcie (entrypoint modułu).
- `NavbarLayout` – wersja layoutowa (bez providera).
- `types/*` – kontrakty stanu dla kontekstu navbaru.

## Krok po kroku (layout/step style)

1. `Navbar` osadza `NavbarProvider`.
2. `NavbarLayout` buduje desktop/mobile UI i obsługuje zachowanie sticky.
3. `navbar_desktop_list` i `navbar_mobile_drawer` renderują linki na podstawie `NAVBAR_LINKS`.
4. `useNavbarActions` realizuje smooth-scroll i zamykanie menu mobilnego.
5. `ui/navbar_link` oraz `ui/navbar_logo` utrzymują spójny, reużywalny rendering elementów nawigacji.

## Co dalej z pozostałymi folderami (rekomendacja)

- **`atoms/`**: docelowo wygasić. Aktualne elementy przenosić do:
  - `components/ui` dla uniwersalnych prymitywów,
  - `components/layout/<moduł>/ui` dla elementów lokalnych modułu,
  - `components/features/<feature>/ui` dla komponentów domenowych.
- **`molecules/` / `organisms/`**: nie rozwijać dalej; nowe sekcje budować jako `layout/*` lub `features/*`.
- **`types/types.ts`**: sukcesywnie odchudzać i przenosić kontrakty modułowe do dedykowanych plików (`types/navbar.ts`, `layout/*/types`).
- **`context/`**: przenosić lokalne contexty do modułu, którego dotyczą (jak `layout/navbar/context`).
