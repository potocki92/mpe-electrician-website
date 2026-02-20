## Footer Component Library

A modular, responsive, and type-safe footer system for React/Next.js projects.
This library is built with TypeScript, Tailwind CSS, and fully documented JSDoc, making it easy to integrate, maintain, and extend.

## Table of Contents
- [Overview](#overview)
- [Installation](#installation)
- [Structure](#structure)
- [Components](#components)
  - [FooterLayout](#footerlayout)
  - [FooterBrandInfo](#footerbrandinfo)
  - [FooterContactSection](#footercontactsection)
  - [FooterServicesSection](#footerservicessection)
  - [FooterBottomBar](#footerbottombar)
  - [FooterSection](#footersection)
  - [FooterListItem](#footerlistitem)
  - [ContactItem](#contactitem)
  - [FooterAdminLink](#footeradminlink)
  - [Footer](#footer)
- [Types](#types)
- [Usage Example](#usage-example)
- [Customization](#customization)
- [License](#license)


## Overview

The footer system is composed of modular organisms and molecules:

**Organisms**: Page-level sections like FooterLayout, FooterBottomBar, FooterBrandInfo, FooterContactSection, FooterServicesSection.

**Molecules**: Reusable elements like FooterSection, FooterListItem, ContactItem, FooterAdminLink.

All components are fully type-safe with TypeScript interfaces and documented via JSDoc for clarity. The system is responsive, accessible, and uses Tailwind CSS for styling.

## Installation

**1. Copy the footer folder into your project:**

```bash
src/components/footer
```

**2. Ensure Tailwind CSS and lucide-react are installed:**

```bash
npm install tailwindcss lucide-react
```
or
```bash
yarn add tailwindcss lucide-react
```

**3. Import and use the footer in your Next.js pages.**

## Structure

```
footer/
├─ footer.constants.ts          # Footer link data and contact items
├─ footer.types.ts              # TypeScript interfaces for all components
├─ footer-layout.tsx            # FooterLayout organism
├─ footer-bottom-bar.tsx        # FooterBottomBar organism
├─ footer-brand-info.tsx        # FooterBrandInfo organism
├─ footer-contact-section.tsx   # FooterContactSection organism
├─ footer-service-section.tsx   # FooterServicesSection organism
├─ subcomponents/
│  ├─ footer-section.tsx        # FooterSection molecule
│  ├─ footer-list-item.tsx      # FooterListItem molecule
│  ├─ contact-item.tsx          # ContactItem molecule
│  ├─ footer-admin-link.tsx     # FooterAdminLink molecule
└─ footer.tsx                   # Main Footer assembly
```

## Components

### FooterLayout

- Props: FooterLayoutProps
- Description: Main footer layout. Accepts brand, content, and bottomBar sections.
- Usage:

```tsx
<FooterLayout
  brand={<FooterBrandInfo />}
  content={
    <>
      <FooterContactSection />
      <FooterServicesSection />
    </>
  }
  bottomBar={<FooterBottomBar />}
/>
```

---

### FooterBrandInfo

- **Props**: `FooterBrandInfoProps` (none)
- **Description**: Displays the brand logo and description. Responsive logo hidden on small screens.

---

### FooterContactSection

- **Props**: `FooterContactSectionProps` (none)
- **Description**: Maps over `CONTACT_ITEMS` array, showing phone, email, and location info.
- Renders an `<a>` if `href` exists; otherwise a `<div>`.

---

### FooterServicesSection

- **Props**: `FooterServicesSectionProps` (none)
- **Description**: Displays a list of services pulled from `FOOTER_LINKS.services`. Uses `FooterListItem` for each service.

---

### FooterBottomBar

- **Props**: `FooterBottomBarProps` (none)
- **Description**: Bottom section with copyright info and admin panel link.

---

### FooterSection

- **Props**: `FooterSectionProps`
  - `title: string` — Section heading
  - `children: ReactNode` — Section content
- **Description**: Generic wrapper for footer sections.

---

### FooterListItem

- **Props**: `FooterListItemProps`
  - `children: ReactNode` — List content
- **Description**: Styled list item used in footer sections.

---

### ContactItem

- **Props**: `FooterContactItemProps`
  - `href?: string` — Optional tel/mailto link
  - `icon: ComponentType<{ className?: string }>` — Icon component
  - `children: ReactNode` — Display text
- **Description**: Single contact item with icon and link/text.

---

### FooterAdminLink

- **Props**: `FooterAdminLinkProps`
  - `href: string` — Link URL
  - `children: ReactNode` — Link text or icon
- **Description**: Small, uppercase link for admin panel. Adds `rel="nofollow"`.

---

### Footer

- **Props**: None
- **Description**: Page-level footer that assembles `FooterLayout` with brand, content, and bottom bar.

---

### Types

All props are defined in `footer.types.ts`:

- `FooterLayoutProps` — brand, content, bottomBar
- `FooterBrandInfoProps` — currently empty
- `FooterContactSectionProps` — currently empty
- `FooterServicesSectionProps` — currently empty
- `FooterBottomBarProps` — currently empty
- `FooterSectionProps` — title, children
- `FooterListItemProps` — children
- `FooterContactItemProps` — href?, icon, children
- `FooterAdminLinkProps` — href, children

## Usage Example

```ts
import { Footer } from "@/components/footer/footer";

export default function HomePage() {
  return (
    <div>
      {/* page content */}
      <Footer />
    </div>
  );
}
```

## Customization

- Replace **logo or brand text** in `FooterBrandInfo`.
- Add or remove **services** in `footer.constants.ts`.
- Add or remove **contact items** in `CONTACT_ITEMS`.
- Styling uses **Tailwind CSS**, so you can customize colors, spacing, and hover effects easily.

## License

MIT License. Free to use and modify in commercial and personal projects.
