# hooks/contact

Hooki obsługujące warstwę logiki formularza kontaktowego.

## Pliki

- `index.ts` – publiczny barrel eksportów.
- `useServiceLogic.ts` – kompozycja danych usług + logika zaznaczania.
- `useSubmit.ts` – submit formularza, statusy, anty-duplikacja, analytics.

## Kontrakty

- `useContactServiceLogic()` zwraca dane usług i funkcje selekcji do warstwy UI.
- `useContactSubmit()` zwraca stan submitu, błędy oraz `onFinalSubmit(data)`.

## Uwagi

- Zabezpieczenie anty-duplikacji submitu korzysta z `localStorage`.
- Hook submitu powinien być wykorzystywany tylko w komponentach klienckich.
