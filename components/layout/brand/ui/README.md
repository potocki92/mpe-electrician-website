## Brand Component Library

A minimal, animated, and composable brand identity component system for React / Next.js projects.
Built with TypeScript, Tailwind CSS, Next/Image, and Motion for smooth UI interactions.

This library provides small atomic components that can be composed into a full brand block (logo + separator + text).

## Table of Contents
- [Overview](#overview)
- [Installation](#installation)
- [Structure](#structure)
- [Components](#components)
  - [BrandLogo](#brandlogo)
  - [BrandSeparator](#brandseparator)
  - [BrandText](#brandtext)
- [Composition Example](#composition-example)
- [Customization](#customization)
- [License](#license)

## Overview

The brand system follows an atomic design approach:

UI:

- BrandLogo
- BrandSeparator
- BrandText

Each component is:

- Fully type-safe (TypeScript)
- Documented via JSDoc
- Styled with Tailwind CSS
- Animation-ready using Motion
- Accessible (decorative elements use aria-hidden)

The components are intentionally small and composable, allowing flexible layout usage in:

- Navbar
- Footer
- Sidebar
- Hero sections

## Installation
1. Copy the brand folder into you project:
```bash
src/components/brand
```
2. Ensure required dependencies are installed:
```bash
npm install motion tailwindcss
```
or
```bash
yarn add motion tailwindcss
```
**Next.js** is required for **next/image**.

## Structure
```
brand/
├─ brand-logo.tsx        # Animated logo component
├─ brand-separator.tsx   # Decorative separator
├─ brand-text.tsx        # Stacked brand text
└─ index.ts              # Optional barrel export
```

## Components
### BrandLogo

- **Props**
    - **className?**: string
- **Description**:
Displays the company logo using next/image with a subtle hover animation powered by Motion.
- **Features**: 
    - Optimized image loading
    - Spring hover scale animation
    - Customizable layout via className
    - Fully responsive
- **Example**:
```tsx
<BrandLogo className="h-10 w-10" />
```

### BrandSeparator
- **Props**: None
- **Description**:
Decorative vertical separator used between brand elements (e.g., logo and text).
- **Features**:
    - Thin vertical line (1.5px)
    - Opacity and scale animation on group-hover
    - Smooth transition
    - Marked aria-hidden="true" for accessibility
- **Example**:
```tsx
<div className="group flex items-center gap-3">
  <BrandLogo />
  <BrandSeparator />
  <BrandText />
</div>
```

### BrandText
- **Props**: None
- **Description**:
Stacked textual representation of the brand name.
- **Features**:
    - Two-line vertical layout
    - Upper subtle descriptor
    - Lower emphasized primary label
    - Tight tracking and leading for compact branding
- **Typography**:  
    - Top line: 10px, bold, muted color
    - Bottom line: 13px, black weight, primary color
- **Example**:
```tsx
<BrandText />
```

## Composition Example

A complete brand block (recommended usage):
```tsx
<div className="group flex items-center gap-3">
  <BrandLogo />
  <BrandSeparator />
  <BrandText />
</div>
```

You can wrap it inside a link:
```tsx
import Link from "next/link";

<Link href="/" className="group flex items-center gap-3">
  <BrandLogo />
  <BrandSeparator />
  <BrandText />
</Link>
```

## Customization

You can easily modify:
- Logo image inside `BrandLogo`
- Hover animation behavior (spring config)
- Typography scale inside `BrandText`
- Separator thickness, color, and animation
- Tailwind theme tokens (primary, muted-foreground)

For multi-client projects, you can make `BrandText` configurable via props (`topLabel`, `bottomLabel`).

## License

MIT License.
Free to use and modify in commercial and personal projects.