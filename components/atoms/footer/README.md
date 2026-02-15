# Footer Atoms

A set of small, reusable **UI atoms** used to build the footer across the application.

This folder follows **Atomic Design** principles:

- **Atoms** are the smallest UI components.
- Purely presentational.
- No business logic or state.
- Can be composed into molecules and organisms.

---

## Components

### FooterText
Pure text atom.  
Used for any text content inside the footer.  

**Props:**
- `children: ReactNode`
- `className?: string`

---

### FooterListItem
List item atom for footer navigation or informational lists.  

**Props:**
- `children: ReactNode`
- `className?: string`

---

### FooterContainer
Layout wrapper atom for footer sections.  

**Props:**
- `children: ReactNode`
- `className?: string`

---

### FooterAdminIcon
Icon atom for footer usage.  

**Props:**
- `icon: LucideIcon`
- `className?: string`

---

### FooterAdminLink
Link atom for footer usage.  

**Props:**
- `href: string`
- `children: ReactNode`
- `className?: string`

---

### types.ts
All TypeScript interfaces for footer atoms:
- `FooterTextProps`
- `FooterListItemProps`
- `FooterContainerProps`
- `FooterAdminIconProps`
- `FooterAdminLinkProps`