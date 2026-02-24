# Contact Form feature module

`contact_form` to moduł feature-first dla formularza kontaktowego. Komponent nie jest reużywalny globalnie i pozostaje blisko domeny `contact`.

## Spis treści
- [Cel modułu](#cel-modułu)
- [Struktura katalogów](#struktura-katalogów)
- [Publiczne API](#publiczne-api)
- [Zasady rozwoju](#zasady-rozwoju)

## Cel modułu
- Utrzymać pełną logikę formularza kontaktowego w jednym miejscu (`features/contact`).
- Oddzielić układ formularza, kroki i typy od globalnych katalogów.
- Zapewnić prosty entrypoint przez `index.ts`.

## Struktura katalogów
```text
contact_form/
├─ index.ts
├─ README.md
├─ multi_step_contact_form.tsx
├─ contact_form_layout.tsx
├─ contact_schema.ts
├─ steps/
│  ├─ contact_step.tsx
│  └─ step_navigation.tsx
└─ types/
   ├─ index.ts
   └─ contact_form.types.ts
```

## Publiczne API
```ts
import { MultiStepContactForm } from "@/components/features/contact/contact_form";
```

## Zasady rozwoju
- Używamy nazewnictwa plików w `snake_case`.
- Typy specyficzne dla formularza trzymamy w `types/`.
- Elementy nieshared zostają w tym module i nie wracają do `organisms`.
