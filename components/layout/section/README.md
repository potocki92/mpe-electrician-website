## Moduł Section

Reużywalny, composable zestaw komponentów sekcji w warstwie `components/layout`.
Moduł dostarcza:
- **spójny kontener sekcji** (`Section`) z domyślnym layoutem,
- **API składane** (`Section.Header`, `Section.Body`, `Section.Badge`, `Section.Title`, `Section.Description`),
- **wydzielone kontrakty typów** w folderze `types/`.

## Struktura katalogu

```text
section/
├─ README.md
├─ index.ts
├─ section.tsx
├─ section_header.tsx
├─ section_body.tsx
├─ section_badge.tsx
├─ section_title.tsx
├─ section_description.tsx
└─ types/
   ├─ README.md
   ├─ index.ts
   ├─ section_root_props.ts
   ├─ section_header_props.ts
   ├─ section_body_props.ts
   ├─ section_badge_props.ts
   ├─ section_title_props.ts
   └─ section_description_props.ts
```

## Publiczne API

- `Section` – komponent główny ze statycznymi slotami:
  - `Section.Header`
  - `Section.Body`
  - `Section.Badge`
  - `Section.Title`
  - `Section.Description`
- Eksporty bezpośrednie: `SectionHeader`, `SectionBody`, `SectionBadge`, `SectionTitle`, `SectionDescription`.
- Eksport typów przez `types/index.ts`.

## Dobre praktyki

- Utrzymuj nazewnictwo plików w `snake_case`.
- Nowe kontrakty typów dodawaj wyłącznie w `types/`.
- Gdy logika renderowania tytułu rośnie, wydzielaj helpery lokalne zamiast rozbudowywać JSX inline.
