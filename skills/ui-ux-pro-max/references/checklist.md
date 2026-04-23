# UI/UX Pro Max — Pre-Delivery Checklist

Run this checklist before delivering any UI code. Covers web and mobile/app contexts.

---

## Web UI Checklist

### Accessibility
- [ ] Text contrast ≥ 4.5:1 for body text (use browser DevTools or WebAIM)
- [ ] Large text / headings contrast ≥ 3:1
- [ ] All images have descriptive `alt` text (`alt=""` for decorative images)
- [ ] All interactive elements have visible `:focus` ring styles
- [ ] Icon-only buttons have `aria-label="Description"`
- [ ] Form inputs have associated `<label>` elements (not just placeholders)
- [ ] Color is not the only indicator of meaning (add icon or text)
- [ ] Tab order matches visual reading order

### Interaction
- [ ] `cursor: pointer` on all clickable elements
- [ ] Hover states on buttons, links, cards, interactive elements
- [ ] Smooth transitions (150–300ms) — no instant snapping
- [ ] Loading/disabled states on async actions (spinner, skeleton, dimmed)
- [ ] No interactive elements under 44×44px

### Layout & Responsive
- [ ] Tested at 375px (small mobile) — no horizontal overflow
- [ ] Tested at 768px (tablet)
- [ ] Tested at 1024px (desktop)
- [ ] Tested at 1440px (wide screen)
- [ ] Max-width container on prose content (avoid edge-to-edge text)
- [ ] Consistent spacing rhythm (multiples of 4 or 8px)
- [ ] No fixed px widths that break on small screens

### Typography
- [ ] Body text ≥ 16px
- [ ] Line-height ≥ 1.5 for body text
- [ ] No more than 2 font families in use
- [ ] Heading hierarchy is logical (h1 → h2 → h3, no levels skipped)
- [ ] No gray-on-gray or low-contrast text combinations

### Visual Quality
- [ ] No emojis used as UI icons — SVG icons only
- [ ] No AI purple/pink gradients (unless it's an AI product)
- [ ] Consistent border-radius system throughout
- [ ] Consistent icon library and stroke weight
- [ ] Color palette is consistent (no ad-hoc colors outside the system)
- [ ] Images: WebP/AVIF format, `loading="lazy"` for below-fold

### Motion
- [ ] `@media (prefers-reduced-motion)` respected
- [ ] No infinite decorative animation loops
- [ ] Transitions use `ease-in-out` (not `linear` for UI feedback)
- [ ] No layout-property animations (`width`, `height`, `top`, `left`) — use `transform`

### Forms (if applicable)
- [ ] Labels visible above the field (not placeholder-only)
- [ ] Inline error messages adjacent to the field
- [ ] Required fields clearly marked
- [ ] Submit button shows loading state while submitting

---

## App UI Checklist (iOS / Android / React Native / Flutter)

### Visual Quality
- [ ] No emojis as icons — use vector icons (Phosphor, SF Symbols, Material)
- [ ] Consistent icon family and stroke weight throughout
- [ ] Official brand assets used with correct proportions
- [ ] Semantic theme tokens used (no hardcoded hex per screen)

### Interaction
- [ ] All tappable elements have pressed state feedback (opacity/elevation/ripple)
- [ ] Touch targets ≥ 44×44pt (iOS) / ≥ 48×48dp (Android)
- [ ] Micro-interaction timing: 150–300ms with native easing
- [ ] Disabled states: visually clear, non-interactive, screen reader announced
- [ ] Screen reader focus order matches visual order
- [ ] No conflicting gestures (tap vs drag vs back-swipe)

### Light / Dark Mode
- [ ] Primary text contrast ≥ 4.5:1 in BOTH light and dark modes
- [ ] Secondary text contrast ≥ 3:1 in both modes
- [ ] Dividers/borders visible in both modes
- [ ] Interaction states distinguishable in both modes
- [ ] Modal scrim opacity 40–60% (strong enough to isolate content)
- [ ] Tested in both themes before delivery

### Layout
- [ ] Safe areas respected (top/bottom notch, gesture zones)
- [ ] Scroll content not hidden behind sticky bars
- [ ] Tested on: small phone, large phone, tablet (portrait + landscape)
- [ ] 4/8dp spacing rhythm consistent across all levels
- [ ] Long-form text readable on large devices (not edge-to-edge)

### Accessibility (App)
- [ ] All images/icons have accessibility labels
- [ ] Form fields: labels, hints, clear error messages
- [ ] Color not the only indicator
- [ ] Reduced motion supported without layout breakage
- [ ] Dynamic Type (iOS) / Font Scale (Android) doesn't break layout
- [ ] Accessibility traits/roles/states correctly announced (selected, disabled, expanded)

---

## Quick Visual Sanity Check

Before any delivery, look at the UI and ask:

1. **Would a non-designer notice something looks "off"?** (spacing inconsistency, misaligned elements)
2. **Can I read every piece of text clearly?** (contrast, size)
3. **Do I know what every button/link will do before I tap it?** (labels, affordance)
4. **Does it work with one hand on a 375px phone?** (tap targets, reachability)
5. **Would it embarrass the team if a designer reviewed this?** (polish, consistency)
