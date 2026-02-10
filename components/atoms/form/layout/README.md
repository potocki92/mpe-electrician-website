# Form field atoms

Low-level, reusable form field components.

This folder contains **atomic form elements** for structuring and annotating forms.  
All components are presentational and designed to be composed into higher-level form structures such as field groups, labeled inputs, and error messages.

---

## Components

### FormFieldset
Fieldset wrapper for grouping form fields.

**Responsibilities:**  
- render `<fieldset>` with optional `<legend>`  
- provide consistent spacing and layout  
- semantic grouping of related fields  

**Non-responsibilities:**  
- validation logic  
- state management of child inputs  

---

### FieldTitle
Title for a form section or fieldset.

**Responsibilities:**  
- render a visually distinct heading (`<h3>`)  
- convey semantic hierarchy in forms  

**Non-responsibilities:**  
- form state handling  
- layout of sibling fields  

---

### FieldLabel
Label for form inputs.

**Responsibilities:**  
- render `<label>` with consistent styling  
- support native HTML attributes (e.g., `htmlFor`)  
- accessible for screen readers  

**Non-responsibilities:**  
- input validation  
- dynamic styling beyond provided props  

---

### FieldDescription
Text description for a form field.

**Responsibilities:**  
- render explanatory or instructional text below a field  
- maintain consistent typography and spacing  

**Non-responsibilities:**  
- dynamic content formatting  
- input state management  

---

### FieldMicrocopy
Microcopy for subtle hints or annotations.

**Responsibilities:**  
- render small helper text near a field  
- allow additional className for styling flexibility  

**Non-responsibilities:**  
- validation or error handling  

---

### FieldError
Error message for a form field.

**Responsibilities:**  
- render error text with distinct styling  
- designed to pair visually with the field it references  

**Non-responsibilities:**  
- trigger validation logic  
- manage visibility of errors  

---

### ErrorIcon
Small decorative icon to accompany errors.

**Responsibilities:**  
- render an error icon (`AlertCircle`)  
- visually indicate an error state next to text  

**Non-responsibilities:**  
- input state tracking  
- interactivity or click handling  

---

## Design decisions

- Components are **purely presentational**, with no internal state.  
- Semantic HTML elements are used (`fieldset`, `legend`, `label`, `p`, `h3`) to ensure accessibility.  
- Components are composable into higher-level forms or form libraries.  
- Styling is handled via Tailwind CSS utility classes.  

---

## Usage

These atoms are intended to be composed into:  
- form molecules (field wrappers with labels, descriptions, and error messages)  
- feature-specific forms  
- integrations with controlled form libraries (React Hook Form, Formik, etc.)  

Business logic, validation, and interactivity should be implemented outside this folder.  

---

## Notes

- Keep these components **small, predictable, and consistent**.  
- Avoid adding side effects or internal state.  
- Maintain API stability to prevent breaking higher-level form structures.
