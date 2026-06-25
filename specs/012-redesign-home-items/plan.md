# Implementation Plan: Redesign dos Itens na Tela Principal

**Branch**: `012-redesign-home-items` | **Date**: 2026-06-25 | **Spec**: `specs/012-redesign-home-items/spec.md`

**Input**: User description — redesign product cards on the home page from vertical to horizontal layout (iFood-style), purely visual change.

## Summary

Modify `ItemCard.tsx` (and optionally `CategorySection.tsx`) to display product cards horizontally: text content (nome, descricão truncada, preço) stacked vertically on the left, product image in a rounded square on the right. All existing behaviors (modals, add-to-cart, quantity controls, drag-to-order) must be preserved untouched.

Design direction: **moderno, elegante, com personalidade** — using Sora font, generous whitespace, subtle shadows, smooth transitions, and the existing CSS custom property color system.

## Technical Context

**Language/Version**: TypeScript ~5.6, Node.js 22+

**Primary Dependencies**: React 18+, Tailwind CSS 3.x, Lucide icons (no new deps)

**Storage**: N/A (purely visual, no data changes)

**Testing**: Manual visual inspection + `npm run build` for type errors

**Target Platform**: Web (mobile-first responsive)

**Project Type**: Web application (React + Vite SPA)

**Performance Goals**: No regression — same number of renders, identical event handlers

**Constraints**:
- Must preserve ALL existing event handlers and modal logic
- Must use existing CSS custom properties (`var(--color-*)`)
- Must be responsive (mobile-first)
- Must follow design tokens already established

**Scale/Scope**: ~3-5 components modified (ItemCard, CategorySection grid), zero new files

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Justification |
|------|--------|---------------|
| **Constitution I — Mobile-first** | ✅ PASS | Cards use `flex` horizontal layout that wraps naturally on small screens; image size reduces proportionally |
| **Constitution II — Acesso Admin vs Cliente** | ✅ PASS | Only client-facing home page (`ItemCard`) is modified; admin unaffected |
| **Constitution III — WCAG 2.1 AA** | ✅ PASS | Same semantic structure (`h3` for product name, `button` with `aria-label`, `img` with `alt`); no new interactive elements |
| **Constitution V — Banco de Dados** | ✅ PASS | No data layer changes; no Firebase/Firestore refs touched |

## Project Structure

### Documentation

```text
specs/012-redesign-home-items/
├── plan.md              # This file
├── research.md          # Phase 0 — design research
├── data-model.md        # No data changes
├── quickstart.md        # Validation guide
└── tasks.md             # Phase 2 — task breakdown (created by /speckit.tasks)
```

### Source Code

```text
src/
├── components/
│   ├── ItemCard.tsx           # MODIFY — main card layout change
│   └── CategorySection.tsx    # MODIFY — adjust grid to allow horizontal cards
└── pages/
    └── HomePage.tsx           # Unchanged
```

## Visual Design Direction

Following the user's input "siga no modelo moderno e elegante. Preciso ter personalidade":

- **Layout**: Horizontal flex row; text left (~65%), image right (~35%)
- **Image**: Square aspect ratio (`aspect-square`), `rounded-xl`, subtle shadow
- **Typography**: Product name in Sora semibold; description in secondary color, clamped to 2 lines (`line-clamp-2`); price in primary color semibold
- **Spacing**: Generous padding, card background with rounded corners and border
- **Personality**: Use the existing vibrant primary color for price and CTAs; smooth `transition-colors` on hover; clean minimal aesthetic
- **Placeholder fallback**: When no image, use a gray rounded square with a subtle icon or the Sora initial letter; maintain `aspect-square`

## Complexity Tracking

None — all constitution gates pass without violations.

## Implementation Strategy

1. **ItemCard.tsx** — Rewrite JSX structure:
   - Change outer `div` from `flex flex-col` to `flex flex-row` with `items-center`  
   - Left column: `flex flex-col flex-1 p-4` containing title, truncated description, price
   - Right column: Image (or placeholder) in an `aspect-square rounded-xl overflow-hidden` container
   - Quantity controls remain in the left column below price (or between description and price)
   - All `onClick` handlers, `aria-label`s, modal triggers, and cart logic are unchanged

2. **CategorySection.tsx** — If needed, adjust the grid to better accommodate horizontal cards:
   - Current: `grid grid-cols-1 sm:grid-cols-2 gap-4`
   - Consider keeping same grid but adjusting `gap` or switching to `flex flex-col gap-4` for a cleaner vertical list of horizontal cards (mobile-first feels more natural as a stacked list)

3. **Build & verify**: `npm run build` must pass; manual visual check per quickstart.md scenarios.

## Key files to modify

- `src/components/ItemCard.tsx` — primary target
- `src/components/CategorySection.tsx` — may need grid adjustment
