## Moduł Step

Reużywalny moduł layoutu do budowania wieloetapowych interfejsów (głównie formularzy).
Łączy kontekst stanu kroku, composable API oraz gotowe elementy UI dla nawigacji i informacji pomocniczych.

## Struktura

```text
step/
├─ README.md
├─ index.ts                 # publiczny eksport modułu
├─ step.tsx                 # główny komponent kompozycyjny (Step.Root + sloty)
├─ step_content.tsx
├─ step_indicator.tsx
├─ step_transition.tsx
├─ step_nav_buttons.tsx
├─ step_trust_bar.tsx
├─ ui/
│  ├─ README.md
│  ├─ index.ts
│  ├─ step_button.tsx
│  ├─ step_trust_item.tsx
│  └─ progress_segment.tsx
└─ types/
   ├─ README.md
   ├─ index.ts
   ├─ step_context_type.ts
   ├─ step_root_props.ts
   ├─ step_navigation_types.ts
   └─ form_step_config.ts
```

## Publiczne API

- `Step` – główny komponent composable (`Step.Indicator`, `Step.Content`, `Step.Transition`, `Step.Button`).
- `StepRoot` – wariant bazowy głównego kontenera.
- Eksporty `ui`, komponentów głównych i `types` z jednego miejsca.

## Zasady rozwoju

- Nazwy plików w tym module utrzymujemy w `snake_case`.
- Typy specyficzne dla Step trafiają do folderu `types/`.
- Nie używamy podziału `atoms/molecules` w tym module.
- Każdy plik zawiera JSDoc opisujący odpowiedzialność komponentu/typu.
