# Tasks: Modal de Finalização de Pedido

**Input**: Design documents from `/specs/003-modal-finalizacao-pedido/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/ui-contracts.md, contracts/data-contracts.md, research.md, quickstart.md

**Tests**: Not explicitly requested — tasks include manual validation per quickstart.md scenarios.

**Organization**: Tasks grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Add shared infrastructure, types, constants, and utilities for the modal feature.

- [X] T001 [P] Add order types (`TipoPedido`, `MetodoPagamento`, `OrderFormData`, `ValidationResult`) to `src/types/index.ts`
- [X] T002 [P] Create `src/constants/config.ts` with `CONFIG` (WhatsApp number, pickup address, store name, locale, DDD)
- [X] T003 [P] Create `src/utils/formatters.ts` with price formatter, phone mask formatter, and phone digit extractor
- [X] T004 [P] Create `src/utils/validators.ts` with pure validation functions: `validateNome`, `validateContato`, `validateEndereco`, `validateTroco`
- [X] T005 Extend `src/store/cartStore.ts` with `limpar()`, `subtotal()`, and `obterItensComDetalhes()` methods

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core hooks and store extensions that MUST be complete before any user story can be implemented.

**⚠️ CRITICAL**: No user story component work can begin until this phase is complete.

- [X] T006 Implement `src/hooks/useOrderForm.ts` — state management and validation for all form fields (tipoPedido, nome, contato, endereco, pontoReferencia, metodoPagamento, troco, observacoes); returns `formData`, `errors`, `isValid`, `validateField`, `setField`
- [X] T007 Implement `src/hooks/useWhatsAppMessage.ts` — generates formatted WhatsApp message string from `OrderFormData` + cart items; returns encoded `wa.me` URL
- [X] T008 Add `src/components/FormValidation.tsx` — reusable accessible error message component with `role="alert"` and `aria-describedby`

**Checkpoint**: Foundation ready — hooks and utilities support all form states and WhatsApp message generation. User story implementation can now begin in parallel.

---

## Phase 3: User Story 1 — Abrir Modal e Revisar Itens (Priority: P1) 🎯 MVP

**Goal**: Customer clicks the floating cart button and the modal opens, displaying cart items with quantity controls and subtotal.

**Independent Test**: Click the cart button → verify modal opens with correct layout (full-screen mobile, centered desktop) → verify all items display quantity, name, unit price × quantity → verify +/− controls update quantity → verify item removal when quantity reaches 0.

### Implementation for User Story 1

- [X] T009 [P] [US1] Create `src/components/OrderModal.tsx` — modal shell with overlay (`bg-black/50 backdrop-blur-sm`), responsive layout (mobile `inset-0`, desktop `max-w-lg mx-auto rounded-2xl max-h-[90vh]`), scrollable content, close button, `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"`, fade-in animation 300ms
- [X] T010 [P] [US1] Create `src/components/OrderItems.tsx` — list items with quantity controls (−/+), item name, unit price × quantity; subtotal at bottom; `aria-label` on controls; calls `onUpdateQuantity` with delta; auto-removes item when quantity reaches 0
- [X] T011 [US1] Wire `OrderModal` and `OrderItems` into `src/pages/HomePage.tsx` — add `isOpen` state, pass `onClose`, pass cart items from store; connect `FloatingCart.tsx` `onClick` to open modal
- [X] T012 [US1] Add modal state management (open/close) to `FloatingCart.tsx` or `HomePage.tsx` — ensure modal can be triggered and closed via X button or overlay click

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Modal opens, items display, quantities update, subtotal shows.

---

## Phase 4: User Story 2 — Selecionar Tipo de Pedido e Preencher Dados (Priority: P1)

**Goal**: Customer selects "Retirada" or "Delivery" and fills required fields per order type, including payment method.

**Independent Test**: Select "Retirada" → verify pickup address displayed + contact input appears → select "Delivery" → verify address, reference, contact, and payment cards appear → select "Dinheiro" → verify change input appears.

### Implementation for User Story 2

- [X] T013 [P] [US2] Create `src/components/OrderTypeSelector.tsx` — two selectable cards "Retirada" and "Delivery"; `role="radiogroup"`; cards with `role="radio"`, `aria-checked`; active state styling; calls `onChange`
- [X] T014 [P] [US2] Create `src/components/PickupForm.tsx` — displays pickup address from `CONFIG.pickupAddress` and contact input with mask `68 9XXXX-XXXX`; `aria-required` on contact; `onBlur` validation
- [X] T015 [P] [US2] Create `src/components/DeliveryForm.tsx` — address input (required, min 10 chars), reference point input (optional), contact input (required, min 10 digits), all with `label` + `aria-required` + `aria-describedby` + `onBlur` validation + error messages via `FormValidation`
- [X] T016 [P] [US2] Create `src/components/PaymentSelector.tsx` — four cards: Pix, Dinheiro, Crédito, Débito; `role="radiogroup"`; `aria-checked`; when "Dinheiro" selected, show numeric "Troco para quanto?" input (optional); validate troco ≥ subtotal on blur
- [X] T017 [US2] Integrate `OrderTypeSelector`, `PickupForm`, `DeliveryForm`, `PaymentSelector` into `OrderModal.tsx` — conditional rendering based on `tipoPedido`; pass form data and errors from `useOrderForm`; handle `onChange` callbacks

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Type selection toggles correct form sections, validation messages display on blur.

---

## Phase 5: User Story 3 — Preencher Dados Finais e Enviar Pedido (Priority: P1)

**Goal**: Customer fills name and observations, and clicks "Enviar pedido pelo WhatsApp" after all required fields are valid.

**Independent Test**: Fill all required fields → verify submit button enables → click submit → verify WhatsApp opens with correctly formatted message including all data; leave required fields empty → verify button stays disabled and validation messages appear.

### Implementation for User Story 3

- [X] T018 [P] [US3] Create `src/components/CustomerInfo.tsx` — name input (required, min 3 chars, `aria-required="true"`) and observations textarea (optional); both with `label` + `aria-describedby` + `onBlur` validation + error messages via `FormValidation`
- [X] T019 [US3] Integrate `CustomerInfo` and submit button into `OrderModal.tsx` — submit button text: "Enviar pedido pelo WhatsApp"; `disabled` until `isValid` from `useOrderForm` is true; button with `aria-disabled` when disabled
- [X] T020 [US3] Implement submit handler in `OrderModal.tsx` — on click, validate all fields via `useOrderForm`; if valid, open `wa.me` link generated by `useWhatsAppMessage`; clear cart via `cartStore.limpar()`; close modal
- [X] T021 [US3] Handle edge cases in `OrderModal.tsx` — empty cart state inside modal (disable submit, show message); troco value < subtotal (validation error); change from Delivery to Retirada (clear delivery-specific fields)

**Checkpoint**: All user stories should now be independently functional. Complete flow from cart → modal → WhatsApp works end-to-end.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsiveness, edge cases, and final validation.

- [X] T022 [P] Add focus trap inside `OrderModal.tsx` — initial focus on close button; trap Tab within modal; restore focus on close
- [X] T023 [P] Verify responsive layout across breakpoints (mobile < 640px full-screen, desktop ≥ 640px centered `max-w-lg`) in `OrderModal.tsx`
- [X] T024 [P] Add transition animations per `ui-contracts.md` — overlay fade-in 300ms, panel scale+fade 300ms, card transitions 200ms, error messages fade+slide 200ms
- [X] T025 [P] Validate all accessibility requirements — `aria-required`, `aria-describedby`, `role="alert"`, labels, contrast, keyboard navigation
- [X] T026 Run quickstart.md validation scenarios — execute all 6 scenarios (open modal, retirada, delivery with cash, WhatsApp send, validations, responsiveness)
- [X] T027 Run `npm run build` and `npm run preview` to verify production build compiles without errors

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately; all tasks parallel
- **Foundational (Phase 2)**: Depends on Setup completion (types, constants, utils, store) — BLOCKS all user stories
- **User Stories (Phase 3–5)**: All depend on Foundational phase completion
  - US1 can be implemented first (modal shell + items)
  - US2 builds on US1 (adds type selector + forms)
  - US3 builds on US2 (adds customer info + submit)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational — no dependencies on other stories; delivers MVP modal
- **User Story 2 (P1)**: Can start after US1 or in parallel if modal shell exists — depends on modal structure; independently testable once integrated
- **User Story 3 (P1)**: Can start after US2 — depends on all form fields being present; independently testable

### Within Each User Story

- Components can be created in parallel (different files)
- Integration into `OrderModal.tsx` must happen after individual components exist
- Validation logic is already in `useOrderForm` (Foundational), so story tasks focus on wiring and UI

### Parallel Opportunities

- All Setup tasks (T001–T005) can run in parallel
- All Foundational tasks (T006–T008) can run in parallel
- US1 components (`OrderModal.tsx`, `OrderItems.tsx`) can be created in parallel
- US2 components (`OrderTypeSelector.tsx`, `PickupForm.tsx`, `DeliveryForm.tsx`, `PaymentSelector.tsx`) can be created in parallel
- US3 component (`CustomerInfo.tsx`) can be created in parallel with submit logic
- All Polish tasks (T022–T027) can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch OrderModal and OrderItems in parallel:
Task: "Create src/components/OrderModal.tsx — modal shell"
Task: "Create src/components/OrderItems.tsx — item list with controls"

# Then integrate:
Task: "Wire OrderModal and OrderItems into HomePage.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (modal opens, shows items, subtotal)
4. **STOP and VALIDATE**: Test modal opening and item review independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently (modal + items)
3. Add User Story 2 → Test independently (type selector + forms + payment)
4. Add User Story 3 → Test independently (customer info + WhatsApp submit)
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (modal + items)
   - Developer B: User Story 2 (type selector + forms + payment)
   - Developer C: User Story 3 (customer info + submit + edge cases)
3. Note: US2 and US3 depend on modal shell from US1, so Developer A should finish T009/T011 first

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify quickstart.md scenarios after each story completion
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
