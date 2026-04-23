# UI/UX Pro Max — Quick Reference

Priority-ordered rules for reviews, bug fixes, and accessibility audits.
Read this file when asked to review, fix, or improve existing UI.

---

## Priority Rule Table

| Priority | Category | Impact | Key Rules | Anti-Patterns |
|---|---|---|---|---|
| 1 | Accessibility | CRITICAL | Contrast 4.5:1 (text), 3:1 (UI), alt text, keyboard nav, aria-labels | No focus rings, icon-only buttons without labels |
| 2 | Touch & Interaction | CRITICAL | Min 44×44px targets, 8px+ spacing, loading feedback within 100ms | Hover-only states, 0ms transitions |
| 3 | Performance | HIGH | WebP/AVIF, lazy loading, CLS < 0.1, no layout shift | Layout thrashing, no loading states |
| 4 | Style Consistency | HIGH | One style system per product, SVG icons (no emoji) | Mixing flat + skeuomorphic randomly |
| 5 | Layout & Responsive | HIGH | Mobile-first, test 375/768/1024/1440px, no horizontal scroll | Fixed px containers, disabled zoom |
| 6 | Typography | MEDIUM | Base 16px body, line-height 1.5+, semantic scale tokens | Text < 12px body, gray-on-gray |
| 7 | Animation | MEDIUM | 150–300ms ease, meaningful motion, prefers-reduced-motion | Decorative loops, animating width/height |
| 8 | Forms | MEDIUM | Visible labels (not placeholder-only), inline errors, autofocus | Top-only errors, unlabeled fields |
| 9 | Navigation | HIGH | Predictable back/forward, bottom nav ≤ 5, deep links | Overloaded nav, broken back behavior |
| 10 | Data & Charts | LOW | Legends, tooltips, accessible colors | Color as only differentiator |

---

## §1 Accessibility (CRITICAL)

### Contrast
- Body text (< 18px): **4.5:1** minimum contrast ratio
- Large text (≥ 18px or bold ≥ 14px): **3:1** minimum
- UI components (icons, borders, focus): **3:1** minimum
- Never: gray-on-gray, light gray placeholder text, transparent on white

### Keyboard Navigation
- All interactive elements must receive `:focus` with a visible ring
- Tab order must match visual reading order
- Modals must trap focus; restore on close
- Skip-to-content link for keyboard/screen reader users

### Screen Readers
- All `<img>` must have descriptive `alt` text (empty `alt=""` for decorative)
- Icon-only buttons: `aria-label="Description"` required
- Form inputs: associated `<label>` (not just placeholder)
- Status changes: `aria-live` regions for dynamic content

### Color
- Never use color as the only way to convey meaning
- Error states need an icon/text label in addition to red color

---

## §2 Touch & Interaction (CRITICAL)

- Minimum tap target: **44×44px** (iOS) / **48×48dp** (Android) / **44px** (web)
- Spacing between adjacent targets: **8px minimum**
- Every button/link needs a visible `:hover` and `:focus` state
- Loading/disabled feedback within **100ms** of user action
- Pressed state: opacity, color shift, or elevation change — no layout shift
- `cursor: pointer` on every clickable element (web)

---

## §3 Performance (HIGH)

- Images: WebP or AVIF, `loading="lazy"` below the fold
- Cumulative Layout Shift (CLS): **< 0.1** — always define image dimensions
- Largest Contentful Paint (LCP): **< 2.5s** — prioritize hero image loading
- Never animate `width`, `height`, `top`, `left` — use `transform` instead
- Avoid `@import` in CSS (blocks rendering) — use `<link>` tags
- Debounce/throttle scroll and resize handlers

---

## §4 Style Consistency (HIGH)

**Universal Anti-Patterns — Always Avoid:**
- Emojis as icons → use SVG (Heroicons, Lucide, Phosphor)
- AI purple/pink gradients on non-AI products (overused)
- Mixing flat + skeuomorphic styles in the same component
- Random border-radius values — define a consistent scale
- Hardcoded hex colors scattered across files — use CSS tokens

**Icon Rules:**
- One icon library per project (don't mix Heroicons + FontAwesome + Feather)
- Consistent stroke width within the same hierarchy level
- Filled vs outline: pick one per hierarchy level, don't mix

---

## §5 Layout & Responsive (HIGH)

- Always mobile-first: define base styles, add breakpoints upward
- Test at: **375px** (small phone), **768px** (tablet), **1024px** (desktop), **1440px** (wide)
- Max-width container for readable prose: `max-w-prose` (65ch) or `max-w-2xl`
- Never full-width text on ultra-wide screens (line length > 75ch hurts readability)
- 8px spacing system base grid — use multiples of 4 or 8
- Safe areas (mobile apps): respect top/bottom notch + gesture zones

---

## §6 Typography (MEDIUM)

**Scale:**
```
xs: 12px   sm: 14px   base: 16px   lg: 18px   xl: 20px
2xl: 24px  3xl: 30px  4xl: 36px   5xl: 48px   6xl: 60px+
```

**Rules:**
- Body text minimum: **16px**
- Line-height body: **1.5–1.6**; headings: **1.1–1.3**
- No more than **2 font families** per project
- Heading hierarchy must be logical (h1 → h2 → h3, no skipping)
- Letter-spacing: tighten large headings (`-0.02em`), loosen small caps (`+0.05em`)

---

## §7 Animation (MEDIUM)

- Micro-interactions (button, hover): **150–200ms**
- Page transitions, modals: **250–350ms**
- Complex sequences: **≤ 500ms** total
- Easing: `ease-in-out` for UI feedback; `ease-out` for elements entering; `ease-in` for exiting
- Always: `@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none; } }`
- Never: infinite decorative loops, bouncing without purpose
- Never: animate `width`/`height` — use `transform: scaleX/Y` instead

---

## §8 Forms (MEDIUM)

- Labels must be visible at all times (never rely on placeholder only)
- Error messages: inline, adjacent to the field, not just at top of form
- Success/error: icon + text + color (never color alone)
- Autofocus first field on modal open
- Show password toggle on password fields
- Required fields: mark clearly (not just red — add `*` with legend)
- Disable submit button while submitting; show loading state

---

## §9 Navigation (HIGH)

- Bottom nav (mobile): max **5 items**
- Active state must be clearly distinguishable from inactive
- Deep links must work (URL reflects current state)
- Back button must return to previous screen predictably
- Breadcrumbs for 3+ level hierarchies
- Sticky nav: add `padding-top` equal to nav height to body/main

---

## §10 Data & Charts (LOW)

- Every chart needs a title, axis labels, and legend
- Tooltips on hover for all data points
- Color palettes must be accessible (test with colorblind simulators)
- Never use color as the only differentiator between data series
- Pattern fills or icons as secondary differentiators
- For time-series: always label the x-axis time range

---

## WCAG Contrast Quick Check

| Text Size | Weight | Min Ratio | Example |
|---|---|---|---|
| < 18px | any | 4.5:1 | `#000` on `#fff` = 21:1 ✓ |
| ≥ 18px | any | 3:1 | `#767676` on `#fff` = 4.5:1 ✓ |
| ≥ 14px | bold | 3:1 | |
| UI component | — | 3:1 | Button border, focus ring |

Tools: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), Tailwind's default palette passes for most combinations at `text-gray-700` on `bg-white`.
