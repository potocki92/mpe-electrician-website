# `lib/forms` — logika formularzy i kroków

Narzędzia do zarządzania walidacją oraz dynamicznym renderingiem formularza wieloetapowego.

## Zawartość

- `step-schema.ts` — schematy kroków formularza.
- `pick-step-schema.ts` — wybór aktywnego schematu dla kroku.
- `conditional-render.ts` — reguły warunkowego pokazywania pól.

## Dobre praktyki

- Rozdzielaj walidację od komponentów UI.
- Dla nowych kroków aktualizuj schemat i selektor kroku równolegle.
