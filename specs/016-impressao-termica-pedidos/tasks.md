# Tasks: Impressão Térmica de Pedidos

**Input**: Design documents from `/specs/016-impressao-termica-pedidos/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/print-view.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify project structure and confirm no new dependencies are needed

- [x] T001 Confirm existing project structure supports the feature in `src/components/admin/` and `src/utils/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create reusable print layout component and formatting helpers that both user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T002 [P] Create utility helper `src/utils/printOrder.ts` for formatting currency, dates, phone numbers, and order status labels for print output
- [x] T003 [P] Create print-specific global styles in `src/styles/print.css` (or inline `@media print` approach) to hide non-printable UI and set `@page size: 80mm auto`
- [x] T004 Create `src/components/admin/AdminPedidoPrintView.tsx` component that renders all order data formatted for 80mm thermal paper

**Checkpoint**: Foundation ready — `AdminPedidoPrintView` can render a complete order and the print styles limit output to 80mm width

---

## Phase 3: User Story 1 - Imprimir pedido a partir do modal (Priority: P1) 🎯 MVP

**Goal**: Add a visible print button in `AdminPedidoModal` that opens the browser print dialog with the thermal layout.

**Independent Test**: Open `/admin/pedidos`, click a pedido to open the modal, click **Imprimir**, and verify the browser print dialog opens with the order content formatted for 80mm thermal paper.

### Implementation for User Story 1

- [x] T005 [US1] Add print button with `aria-label="Imprimir pedido"` to the header of `src/components/admin/AdminPedidoModal.tsx`
- [x] T006 [US1] Wire print button in `src/components/admin/AdminPedidoModal.tsx` to call `window.print()` using `AdminPedidoPrintView` as the printable content
- [x] T007 [US1] Ensure `AdminPedidoPrintView` receives `pedido`, `nomeCliente`, and `contato` props from `AdminPedidoModal.tsx`
- [x] T008 [US1] Validate that canceling the browser print dialog returns focus to the modal without changing order state

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Ler pedido impresso em papel térmico (Priority: P2)

**Goal**: Ensure the printed output is readable with large bold font and handles long content gracefully.

**Independent Test**: Print a complete order (or preview as PDF) and verify that items, quantities, prices, customer data, status, and total are readable with minimum 14pt bold font, without truncation on 80mm width.

### Implementation for User Story 2

- [x] T009 [P] [US2] Apply `font-size: 14pt` and `font-weight: bold` to primary order data in `src/components/admin/AdminPedidoPrintView.tsx`
- [x] T010 [P] [US2] Add `word-wrap: break-word` and spacing rules in the print styles to prevent overflow for long item names, observations, and addresses
- [x] T011 [US2] Highlight order total and order number with larger/bolder typography in `src/components/admin/AdminPedidoPrintView.tsx`
- [x] T012 [US2] Render status label, discount/coupon info, delivery fee, and change info (`troco`) when present in `src/components/admin/AdminPedidoPrintView.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, edge cases, and final validation

- [x] T013 [P] Run `npm run lint` and fix any issues introduced in `src/components/admin/AdminPedidoModal.tsx`, `src/components/admin/AdminPedidoPrintView.tsx`, and `src/utils/printOrder.ts`
- [x] T014 [P] Validate `quickstart.md` scenarios manually: open modal, click print, verify 80mm layout, cancel print, verify modal remains open
- [x] T015 Add Portuguese docstrings/comments to new functions in `src/utils/printOrder.ts` and the new component `src/components/admin/AdminPedidoPrintView.tsx`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — Builds on the print view component created for US1 but focuses on styling/readability

### Within Each User Story

- Core component before wiring
- Wiring before edge-case handling
- Story complete before moving to next priority

### Parallel Opportunities

- T002, T003, and initial T004 structure can be started in parallel
- T005 and T009 can be worked on in parallel once the foundational print view exists
- T013 and T014 can run in parallel during polish

---

## Parallel Example: User Story 1

```bash
# After Foundational phase, launch US1 wiring tasks:
Task: "T005 [US1] Add print button with aria-label in src/components/admin/AdminPedidoModal.tsx"
Task: "T006 [US1] Wire print button in src/components/admin/AdminPedidoModal.tsx"
Task: "T007 [US1] Ensure AdminPedidoPrintView receives props from AdminPedidoModal.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Run Polish phase → Final validation

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (button + wiring)
   - Developer B: User Story 2 (readability + styling)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
