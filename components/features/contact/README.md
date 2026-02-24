# Contact feature

Sekcja `contact` została przeniesiona do architektury **feature-first** i nie korzysta już z podziału atomic design (`atoms` / `molecules`).

## Struktura

- `contact-section.tsx` — główny kontener sekcji renderowany na stronie głównej.
- `contact-calendar.tsx` — złożony element formularza (datepicker).
- `ui/` — drobne, współdzielone elementy UI dla feature contact.
- `index.ts` — publiczny eksport feature.

## Zasady

1. Komponenty specyficzne dla tej sekcji trzymamy w `components/features/contact`.
2. Małe elementy prezentacyjne trzymamy w `ui/`.
3. Elementy kompozytowe (sekcje, większe bloki) trzymamy w katalogu głównym feature.
4. Jeśli komponent nie jest używany poza contact, nie wynosimy go do globalnych katalogów.
