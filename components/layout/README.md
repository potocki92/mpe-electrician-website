# Layout

Komponenty grupujemy według odpowiedzialności, nie poziomów Atomic Design.

- `brand`, `navbar`, `footer`, `section`, `step`, `whatsapp`: istniejące elementy strukturalne.
- `card/`: złożony komponent Card, lokalne elementy w `ui/`, typy w `types.ts`. Import: `@/components/layout/card`.
- `select/`: złożony wybór, kontekst i powiązane elementy UI. Import: `@/components/layout/select`.
- `form/subcomponents/field/service-select.tsx`: pole wyboru usług połączone z logiką formularza.
- `dialog/`: kontrolowane mobilne i desktopowe okna formularza kontaktowego. Import: `@/components/layout/dialog`.
- `primitives/`: proste wspólne wrappery Icon/Text.

`components/ui` pozostaje warstwą bazowych komponentów Radix/shadcn. `components/features` zawiera funkcje domenowe, `components/admin` panel MPE. Używaj lokalnych barrel exports w komponowalnych modułach i typów importowanych przez `import type`.
