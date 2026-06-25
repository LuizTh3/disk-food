# Tasks: Redesign dos Itens na Tela Principal

**Input**: Design documents from `specs/012-redesign-home-items/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: Not requested — manual visual validation per quickstart.md

**Organization**: Single user story (P1) — all tasks are purely visual, no data changes.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1)
- Include exact file paths in descriptions

## Path Conventions

Project is a React + Vite SPA at repository root: `src/components/`

---

## Phase 1: Setup — Codebase Familiarization

**Purpose**: Read current component code to plan the exact changes before implementing. No code changes in this phase.

- [x] T001 Read `src/components/ItemCard.tsx` in full to understand current JSX structure, Tailwind classes, and event handler flow

**Checkpoint**: Ready to modify — all existing handlers, types, and props are understood.

---

## Phase 2: Foundational — No Blocking Prerequisites

**Purpose**: This feature is purely visual — no data layer, no new dependencies, no infrastructure needed. Phase 2 is intentionally empty.

⚠️ No foundational work required. User story implementation can begin immediately after Phase 1.

---

## Phase 3: User Story 1 — Visualizar cardápio com novo layout de itens (Priority: P1) 🎯 MVP

**Goal**: Redesign product cards from vertical (image-top/text-bottom) to horizontal iFood-style layout with text left, image right. All event handlers, modals, and cart logic preserved unchanged.

**Independent Test**: Load the home page and visually verify all products render as horizontal cards with image on the right, text (name, truncated description, price) on the left, and that clicking/tapping preserves existing modal/cart behavior.

### Implementation for User Story 1

- [x] T002 [US1] Restructure `src/components/ItemCard.tsx` outer container from `flex flex-col` to `flex flex-row` with `items-stretch` for horizontal layout; add left column (`flex flex-col flex-1 p-4`) for text content and right column for image/placeholder

- [x] T003 [US1] Move product image to a right-side container in `src/components/ItemCard.tsx` using `w-28 sm:w-36 aspect-square rounded-xl overflow-hidden` with the existing `object-cover` img inside; keep `onClick={handleClickProduct}` and all existing attributes on the image wrapper

- [x] T004 [US1] Implement image placeholder fallback in `src/components/ItemCard.tsx`: when `!item.imagem`, render a `div` with `w-28 sm:w-36 aspect-square rounded-xl bg-[var(--color-card-bg)]` showing a `ImageIcon` (from lucide-react) in muted color as placeholder; update the `onError` handler on `<img>` to show the same placeholder instead of setting `display: none`

- [x] T005 [US1] Reorder text content in the left column of `src/components/ItemCard.tsx` so the vertical stack is: product name (`h3`, Sora semibold), truncated description (`p`, line-clamp-2, text-secondary), price (`span`, text-primary semibold), and finally the quantity control buttons (`Plus/Minus`) at the bottom with `mt-auto`

- [x] T006 [US1] Adjust `src/components/CategorySection.tsx` grid from `grid grid-cols-1 sm:grid-cols-2 gap-4` to `flex flex-col gap-3` so horizontal cards stack naturally as a vertical list matching the iFood-style single-column layout

**Checkpoint**: At this point, the redesign should be fully functional. Load the home page and verify per quickstart.md scenarios.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Type-check, build verification, and final visual polish.

- [x] T007 Run `npx tsc --noEmit` at project root to verify no TypeScript errors after all changes
- [x] T008 Run `npm run build` at project root to verify production build completes without errors

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — read-only
- **Foundational (Phase 2)**: N/A — empty
- **User Story 1 (Phase 3)**: Depends on T001 (understanding the code) only
- **Polish (Phase 4)**: Depends on all Phase 3 tasks being complete

### User Story Dependencies

- **User Story 1 (P1)**: Single story — no cross-story dependencies

### Within User Story 1

- T002 (outer container) should come first (structural change)
- T003, T004 (image right side) — can be done after T002
- T005 (text left side + controls) — must accommodate the new flex layout from T002
- T006 (CategorySection grid) — independent of ItemCard internal changes

### Parallel Opportunities

- T001 (read code) is standalone — can be done first
- T002, T003, T004, T005, T006 — **can all run in parallel** after T001 since they modify different parts of `ItemCard.tsx` and `CategorySection.tsx`

---

## Parallel Example: User Story 1

```bash
# Can run in parallel after T001:
Task: "Restructure outer container in src/components/ItemCard.tsx"
Task: "Move image to right side in src/components/ItemCard.tsx"
Task: "Implement image placeholder in src/components/ItemCard.tsx"
Task: "Reorder text content left column in src/components/ItemCard.tsx"
Task: "Adjust grid in src/components/CategorySection.tsx"
```

---

## Implementation Strategy

### MVP (User Story 1 Only — this IS the MVP)

1. Complete T001: Read current ItemCard.tsx code
2. Complete T002–T006: Implement horizontal card redesign
3. Complete T007–T008: Type-check and build verification
4. **STOP and VALIDATE**: Manually verify per quickstart.md scenarios

### Incremental Delivery

1. T001 → understand the codebase (1 min)
2. T002 → rough horizontal layout appears (squished but functional)
3. T003 + T004 → image on right with placeholder fallback
4. T005 → text reordering with proper spacing
5. T006 → CategorySection single-column list
6. T007 + T008 → type-check and build pass
7. Demo ready!

---

## Notes

- [P] tasks = different files, no dependencies
- [US1] label maps task to User Story 1
- No test tasks — manual visual validation per quickstart.md
- Commit after each logical group (after T006, after T008)
- Stop at any checkpoint to validate
- **Design direction**: "moderno, elegante, com personalidade" — use Sora font, generous whitespace, subtle shadows, smooth transitions, primary color accents on price and CTAs
