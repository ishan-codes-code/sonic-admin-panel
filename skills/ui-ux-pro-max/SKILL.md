---
name: ui-ux-pro-max
description: >
  UI/UX design intelligence for building professional interfaces across any platform or framework.
  Use this skill for ANY UI/UX task — even if the user doesn't say "UI" explicitly. Triggers on
  plan/build/create/design/implement/review/fix/improve/optimize/enhance/refactor for websites,
  landing pages, dashboards, admin panels, e-commerce, SaaS, portfolios, blogs, mobile apps,
  .html/.tsx/.vue/.svelte files, and UI elements like buttons, modals, navbars, sidebars, cards,
  tables, forms, charts. Also triggers on style keywords like glassmorphism, claymorphism,
  minimalism, brutalism, neumorphism, bento grid, dark mode, responsive, flat design. And topics
  like color palette, accessibility, animation, layout, typography, font pairing, spacing, hover,
  shadow, gradient. Covers 67 UI styles, 161 color palettes, 57 font pairings, 99 UX guidelines,
  25 chart types, 16 tech stacks including React, Next.js, Vue, Svelte, Astro, SwiftUI, React
  Native, Flutter, Nuxt, Nuxt UI, Tailwind, shadcn/ui, Jetpack Compose, Three.js, Angular, and
  Laravel. Powered by the UI UX Pro Max v2.5.0 design system reasoning engine.
---

# UI/UX Pro Max — General AI Agent Skill

Design intelligence engine for production-grade UI/UX across any platform. Based on the
open-source [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) skill (57k+ GitHub stars).

## Skill Structure

```
ui-ux-pro-max/
├── SKILL.md                  ← You are here (entry point)
├── scripts/
│   ├── search.py             ← BM25 search engine (main CLI)
│   ├── design_system.py      ← Design system generator
│   └── core.py               ← Search core & CSV config
├── data/
│   ├── styles.csv            ← 67 UI styles
│   ├── colors.csv            ← 161 color palettes
│   ├── typography.csv        ← 57 font pairings
│   ├── ux-guidelines.csv     ← 99 UX rules & anti-patterns
│   ├── ui-reasoning.csv      ← 161 industry reasoning rules
│   ├── products.csv          ← 161 product type definitions
│   ├── landing.csv           ← 24 landing page patterns
│   ├── charts.csv            ← 25 chart type recommendations
│   ├── icons.csv             ← Icon library recommendations
│   ├── app-interface.csv     ← App UI (iOS/Android) guidelines
│   ├── react-performance.csv ← React perf best practices
│   ├── google-fonts.csv      ← 1900+ Google Fonts catalog
│   └── stacks/               ← 16 stack-specific guideline files
│       ├── react.csv, nextjs.csv, vue.csv, nuxtjs.csv, nuxt-ui.csv
│       ├── svelte.csv, astro.csv, angular.csv, laravel.csv
│       ├── react-native.csv, flutter.csv, swiftui.csv
│       ├── jetpack-compose.csv, shadcn.csv, html-tailwind.csv, threejs.csv
└── references/
    ├── quick-reference.md    ← Priority rules cheat sheet (read for reviews/fixes)
    ├── stacks.md             ← Stack selection guide
    └── checklist.md          ← Pre-delivery checklist
```

> **Claude.ai note:** Python scripts require a filesystem. In Claude.ai, read the CSV files
> directly with the `view` tool and apply the reasoning process described below manually.

---

## When to Use This Skill

| Scenario | Start From |
|---|---|
| New page / full project | Step 1 → Step 2 (design system) |
| New component | Step 3 (domain search: style, ux) |
| Choose style / color / font | Step 2 (design system) |
| Review existing UI for issues | `references/quick-reference.md` |
| Fix a specific UI bug | Quick Reference → relevant section |
| Stack best practices | Step 4 (stack search) |
| Charts / data viz | Step 3 `--domain chart` |

---

## Step 1: Analyze Requirements

Extract from the user's request:
- **Product type** — SaaS, e-commerce, portfolio, healthcare, gaming, etc.
- **Target audience** — consumer, enterprise, B2B, age group
- **Style keywords** — minimal, vibrant, dark, playful, luxury, etc.
- **Tech stack** — if specified; default to HTML + Tailwind

---

## Step 2: Generate Design System (ALWAYS Do This First)

Run the design system generator before writing any code:

```bash
python3 skills/ui-ux-pro-max/scripts/search.py "<product_type> <industry> <keywords>" --design-system [-p "Project Name"]
```

**Example:**
```bash
python3 skills/ui-ux-pro-max/scripts/search.py "beauty spa wellness service" --design-system -p "Serenity Spa"
python3 skills/ui-ux-pro-max/scripts/search.py "fintech crypto trading dark" --design-system -p "CryptoApp"
python3 skills/ui-ux-pro-max/scripts/search.py "saas b2b dashboard analytics" --design-system -p "DataCo"
```

This outputs a complete design system: pattern + style + colors + typography + effects + anti-patterns.

### Persist Design System Across Sessions

```bash
# Save to design-system/MASTER.md
python3 skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system --persist -p "Project Name"

# Also create a page-specific override
python3 skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system --persist -p "Project Name" --page "dashboard"
```

Hierarchical retrieval: check `design-system/pages/<page>.md` first → fall back to `design-system/MASTER.md`.

---

## Step 3: Domain Searches (Supplement Design System)

```bash
python3 skills/ui-ux-pro-max/scripts/search.py "<keyword>" --domain <domain> [-n <max_results>]
```

| Domain | Use For | Example Query |
|---|---|---|
| `product` | Product type patterns | `"entertainment social"` |
| `style` | UI style details & CSS keywords | `"glassmorphism dark"` |
| `color` | Color palettes by product type | `"fintech trust blue"` |
| `typography` | Font pairings & imports | `"elegant serif luxury"` |
| `landing` | Landing page structures / CTA | `"hero social-proof pricing"` |
| `chart` | Chart type recommendations | `"real-time monitoring dashboard"` |
| `ux` | Best practices & anti-patterns | `"animation accessibility z-index"` |
| `react` | React/Next.js performance | `"memo rerender suspense"` |
| `web` | App UI guidelines (iOS/Android) | `"safe-areas touch-targets"` |
| `prompt` | AI/CSS prompt keywords | `"minimalism"` |

---

## Step 4: Stack-Specific Guidelines

```bash
python3 skills/ui-ux-pro-max/scripts/search.py "<keyword>" --stack <stack>
```

Available stacks: `react`, `nextjs`, `vue`, `nuxtjs`, `nuxt-ui`, `svelte`, `astro`, `angular`,
`laravel`, `react-native`, `flutter`, `swiftui`, `jetpack-compose`, `shadcn`, `html-tailwind`, `threejs`

**Examples:**
```bash
python3 skills/ui-ux-pro-max/scripts/search.py "form validation" --stack react
python3 skills/ui-ux-pro-max/scripts/search.py "navigation tabs" --stack swiftui
python3 skills/ui-ux-pro-max/scripts/search.py "responsive grid" --stack html-tailwind
```

For stack selection guidance → see `references/stacks.md`

---

## Step 5: Pre-Delivery Validation

Before delivering code, run a UX validation pass:

```bash
python3 skills/ui-ux-pro-max/scripts/search.py "animation accessibility z-index loading" --domain ux
```

Then run through the full checklist → `references/checklist.md`

---

## Tips for Better Search Results

- **Multi-dimensional queries** work best: `"entertainment social vibrant content-dense"` not just `"app"`
- Always run `--design-system` first, then `--domain` to deep-dive any specific dimension
- Re-run `--design-system` with different keywords if the first result doesn't fit
- For implementation, always add `--stack <your-stack>` for specific guidance

---

## Reference Files

| File | When to Read |
|---|---|
| `references/quick-reference.md` | Reviews, bug fixes, accessibility audits |
| `references/stacks.md` | Choosing or switching tech stacks |
| `references/checklist.md` | Pre-delivery quality gate |

---

*UI UX Pro Max v2.5.0 — https://github.com/nextlevelbuilder/ui-ux-pro-max-skill*
