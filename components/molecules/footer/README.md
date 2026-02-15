# Footer Molecules

Molecules are UI components that combine **two or more atoms** to form small functional blocks.

These components are **reusable** and **presentational**, containing no business logic.

---

## Components

### FooterContactItem
Combines icon + link + text.  
Used for phone, email, or social links in the footer.

Props:
- `href: string`
- `icon: LucideIcon`
- `children: ReactNode`

---

### FooterSection
Wrapper for footer sections with a title.  
Can contain any atoms or molecules as children.

Props:
- `title: string`
- `children: ReactNode`

---

### FooterServicesList
Renders a list of services using FooterListItem atom.  

Props:
- `services: string[]`