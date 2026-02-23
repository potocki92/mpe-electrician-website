# hooks/navbar

Hooki odpowiedzialne za interakcje nawigacji: scroll do sekcji, obsługa hash i akcje menu mobilnego.

## Pliki

- `navbarScrollConfig.ts` – stałe offsetów dla obliczeń scrolla.
- `useHashScroll.ts` – przewinięcie do elementu wskazanego hashem URL.
- `useNavbar.ts` – dostęp do `NavbarContext`.
- `useNavbarActions.ts` – akcje scrollowania i zamykania menu.

## Uwagi

- Wszystkie obliczenia scrolla uwzględniają wysokość paska nawigacji.
- API hooków jest przygotowane pod smooth-scroll i routing Next.js.
