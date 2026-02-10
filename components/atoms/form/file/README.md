# File form atoms

A set of small, reusable UI atoms used to build file upload
and file preview experiences across the application.

This folder follows **Atomic Design** principles.
All components here are presentational and contain no business logic.

---

## Components

### BaseFileDropzone
Low-level drag & drop wrapper.
Handles pointer, drag and hover states.
Does not manage files by itself.

Used as a building block for higher-level upload components.

---

### FileHiddenInput
Hidden `<input type="file" />` element.

Used to:
- trigger native file picker
- integrate with controlled upload flows

---

### FileHint
Displays helper or validation text below file inputs.

Examples:
- allowed file types
- max file size
- validation errors (visual only)

---

### FileInfoName
Displays file name with truncation and overflow handling.

Does not perform any file parsing.

---

### FileInfoSize
Displays formatted file size.

- Accepts size in bytes
- Formats to KB / MB
- Formatting logic is intentionally simple

---

### FilePreviewImage
Renders image preview using an object URL.

- Expects a valid preview URL
- No fallback logic included

---

### FilePreviewPdfIcon
Visual placeholder for PDF files.

PDF files are not rendered as previews due to:
- performance cost
- inconsistent browser support
- security considerations

---

### FileRemoveButton
Icon button for removing a selected file.

- No state management
- Emits `onClick` only

---

### FileUploadIcon
Generic upload icon.

Used in:
- empty states
- dropzones
- buttons

---

## Design decisions

- Atoms contain **no business logic**
- State management lives outside this folder
- Components are framework-agnostic UI primitives
- No side effects (no `URL.createObjectURL`, no cleanup logic)

---

## Usage

These atoms are intended to be composed into:
- file upload fields
- file preview lists
- drag & drop areas

Higher-level logic should live in:
- `molecules`
- `organisms`
- feature-specific components
