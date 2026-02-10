# Form input atoms

Low-level, reusable form input components.

This folder contains **atomic form controls** built on top of native HTML
inputs and textarea elements.  
All components are presentational and are designed to be composed into
higher-level form structures.

---

## Components

### BaseInput
Base text input component.

Responsibilities:
- render native `<input />`
- provide consistent visual styling
- handle focus, disabled and placeholder states

Non-responsibilities:
- validation logic
- form state management
- value formatting

---

### BaseArea
Textarea input component.

Responsibilities:
- render native `<textarea />` (via shared `Textarea` component)
- handle multi-line text display
- manage focus and disabled states

Non-responsibilities:
- auto-resize logic
- validation and form state

---

### BaseSelect
Base select input component.

Responsibilities:
- render native `<select />`
- support options passed via `options` prop
- allow custom options via `children`
- handle focus and disabled states

Non-responsibilities:
- async data loading
- custom dropdown behavior
- option normalization

---

### BaseCheckbox
Checkbox input component.

Responsibilities:
- render native `<input type="checkbox" />`
- preserve native accessibility semantics
- provide custom visual styling

Non-responsibilities:
- checkbox group logic
- controlled/uncontrolled state handling

---

### BaseRadio
Radio input component.

Responsibilities:
- render native `<input type="radio" />`
- provide custom radio styling
- preserve native interaction behavior

Non-responsibilities:
- radio group management
- selection logic across multiple radios

---

### BaseChips
Chips-style single-select input component.

Responsibilities:
- render selectable chip options
- emit selected value via `onChange`
- visually indicate active selection

Non-responsibilities:
- multi-select behavior
- value normalization
- form integration logic

---

### InputIcon
Decorative input icon component.

Responsibilities:
- render a visual icon inside input fields
- remain non-interactive

Non-responsibilities:
- input state handling
- accessibility logic
- click or hover interactions

---

## Design decisions

- Native HTML inputs are preferred over fully custom controls
- Accessibility relies on native browser semantics
- Components are fully controlled externally
- No side effects or state management inside atoms
- Styling is handled via utility classes

---

## Usage

These atoms are intended to be composed into:
- form molecules (labels, wrappers, validation messages)
- feature-specific forms
- controlled form libraries integrations

Business logic, validation and side effects should live outside this folder.

---

## Notes

- These components should remain small and predictable
- Breaking changes should be avoided
- API stability is prioritized over feature richness
