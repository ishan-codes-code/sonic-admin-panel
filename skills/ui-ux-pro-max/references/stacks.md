# UI/UX Pro Max — Stack Selection Guide

Use this file when the user hasn't specified a stack, or when helping them choose one.

---

## Quick Selection Matrix

| Stack | Best For | Avoid When |
|---|---|---|
| **HTML + Tailwind** | Prototypes, static sites, universal default | Large SPAs needing component state |
| **React** | Component-driven SPAs, design systems | Simple static pages |
| **Next.js** | Full-stack web, SEO-critical, SSR/SSG | Pure client-side tool |
| **Vue** | Mid-size SPAs, friendly DX | Enterprise/large teams preferring React |
| **Nuxt.js** | Vue full-stack, SSR | React ecosystem preference |
| **Nuxt UI** | Nuxt apps needing fast component library | Non-Nuxt projects |
| **shadcn/ui** | React apps needing accessible, customizable components | Non-React |
| **Svelte / Astro** | Performance-first, minimal JS, content sites | Heavy interactive apps |
| **Angular** | Large enterprise SPAs, teams with Java/OOP background | Small projects (overhead) |
| **Laravel** | PHP monolith, blade templates, Livewire | Node.js/JAMstack preference |
| **SwiftUI** | iOS / macOS native apps | Android-first |
| **Jetpack Compose** | Android native apps | iOS-first |
| **React Native** | Cross-platform mobile (iOS + Android) from web team | Deep native API needs |
| **Flutter** | Cross-platform mobile + desktop, pixel-perfect | Web-primary projects |
| **Three.js** | 3D, WebGL, immersive web experiences | Standard UI (overkill) |

---

## Stack-Specific Notes

### HTML + Tailwind (Default)
- Use when stack is not specified
- Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<article>`)
- Tailwind utility-first: responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
- Avoid inline styles; use Tailwind classes or CSS custom properties

### React + Tailwind
- Use `cn()` (clsx + twMerge) for conditional class composition
- Prefer compound components for complex UI (Dialog, Dropdown, Tabs)
- Headless UI or Radix UI for accessible primitives
- Never inline styles for theming — use CSS variables or Tailwind tokens

### Next.js
- App Router by default (Next.js 13+)
- React Server Components (RSC) for non-interactive UI
- `use client` directive only when needed (event handlers, hooks)
- Image: always use `<Image>` component from `next/image`
- Fonts: use `next/font` for zero-layout-shift font loading

### shadcn/ui
- Import components to `components/ui/` — customize via `className` prop
- Use `variant` and `size` props before writing custom components
- Extend via `cva()` for new variants; don't override with inline styles
- All components are Radix-based → accessible by default

### Vue / Nuxt
- Options API for simpler components; Composition API for complex logic
- `<script setup>` preferred in Vue 3
- Nuxt: use `useAsyncData` / `useFetch` for data fetching
- Nuxt UI: wrap Radix Vue primitives with Tailwind tokens

### SwiftUI
- Use SF Symbols for all system icons
- System colors (`Color.primary`, `.secondary`, `.accentColor`) for auto dark mode
- `@State`, `@Binding`, `@ObservedObject` for reactive state
- `AccessibilityLabel` on all interactive elements

### Flutter
- Material 3 theme tokens for consistent color/typography
- `ThemeData` for centralized design tokens
- `Semantics` widget for accessibility
- `LayoutBuilder` for responsive breakpoints

### React Native
- `StyleSheet.create()` for performance-optimized styles
- `SafeAreaView` / `useSafeAreaInsets` for notch handling
- `FlatList` / `SectionList` for virtualized long lists
- `@expo/vector-icons` or `react-native-vector-icons` for SVG icons

---

## When to Search Stack Guidelines

```bash
# Get framework-specific best practices
python3 skills/ui-ux-pro-max/scripts/search.py "form validation accessibility" --stack react
python3 skills/ui-ux-pro-max/scripts/search.py "navigation safe areas" --stack react-native
python3 skills/ui-ux-pro-max/scripts/search.py "dark mode tokens" --stack swiftui
python3 skills/ui-ux-pro-max/scripts/search.py "server components data fetching" --stack nextjs
python3 skills/ui-ux-pro-max/scripts/search.py "responsive grid layout" --stack html-tailwind
```
