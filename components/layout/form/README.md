## Moduł Form (Layout-first)

Nowa architektura formularzy oparta o `layout/form`, która zastępuje wcześniejszy podział atom/molecule.

## Spis treści
- [Cel modułu](#cel-modułu)
- [Architektura](#architektura)
- [Struktura katalogów](#struktura-katalogów)
- [Publiczne API](#publiczne-api)

## Cel modułu
- Ujednolicenie wszystkich komponentów formularzy w jednym module layout.
- Rozdzielenie odpowiedzialności na warstwy: `views`, `subcomponents`, `ui`, `types`.
- Zapewnienie jednego wejścia eksportu (`index.ts`) wskazującego główny komponent formularza.

## Architektura
1. `views/` – wysokopoziomowe komponenty kompozycyjne formularza.
2. `subcomponents/` – logika pól i komponentów pośrednich.
3. `ui/` – prymitywy UI i subkomponenty wizualne.
4. `types/` – kontrakty typów i mapowanie field-rendererów.

## Struktura katalogów
```text
form/
├─ index.ts                  # eksportuje wyłącznie Form
├─ README.md
├─ views/
├─ subcomponents/
├─ ui/
└─ types/
```

## Publiczne API
```ts
import { Form } from "@/components/layout/form";
```
