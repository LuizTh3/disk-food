# Tasks: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Input**: Design documents from `specs/013-refactor-config-delivery/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/interfaces.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure adjustments

- [x] T001 [P] Rename `src/pages/admin/` page component to `src/pages/configuracoes/` and create placeholder for new `/admin` maintenance page
- [x] T002 [P] Update route definitions in `src/constants/routes.ts` to include `/configuracoes` and repurpose `/admin`
- [x] T003 Add `src/constants/orderStates.ts` with delivery state machine constants and legacy state mapping

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types, utilities, and shared components that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 [P] Update `src/types/order.ts` with new `OrderDeliveryState` union and `OrderTransitionPayload` interface
- [x] T005 [P] Create `src/utils/validators.ts` with password validation (min 6 chars, 1 letter, 1 number) and reason validation (min 3 chars)
- [x] T006 [P] Create `src/utils/stateMachine.ts` with `stateActions` map and `transitionsRequiringReason` array
- [x] T007 [P] Create `src/utils/legacyStateMapper.ts` with mapping function from old order states to new delivery states
- [x] T008 [P] Create reusable `src/components/admin/ReasonModal.tsx` component for capturing transition/cancellation reason with validation

**Checkpoint**: Foundation ready — types, validators, state machine, and shared modal available. User story implementation can now begin in parallel.

---

## Phase 3: User Story 1 - Gerenciamento de Pedidos Delivery (Priority: P1) 🎯 MVP

**Goal**: Implement the full delivery order state flow with WhatsApp integration, mandatory reason capture, and action buttons per state.

**Independent Test**: Open `/pedidos`, select a delivery order, and verify the complete flow: define freight → WhatsApp → confirm → preparing → send delivery → finish, with reason modal at each step.

### Implementation for User Story 1

- [x] T009 [US1] Implement Zustand store slice for delivery order state management in `src/store/orderDeliveryStore.ts`
- [x] T010 [P] [US1] Create `src/components/orders/OrderActionButtons.tsx` rendering correct buttons per `OrderDeliveryState`
- [x] T011 [P] [US1] Create `src/components/orders/DefineFreteModal.tsx` for setting freight value on new delivery orders
- [x] T012 [US1] Integrate `ReasonModal` into order action handlers in `src/components/orders/OrderActionButtons.tsx`
- [x] T013 [US1] Implement WhatsApp message opening with existing template in `src/services/whatsappService.ts` (reuse existing templates)
- [x] T014 [US1] Create `src/components/orders/NoWhatsAppModal.tsx` showing client name, phone number, and copy-to-clipboard option
- [x] T015 [US1] Wire up `NoWhatsAppModal` in `OrderActionButtons.tsx` when client has no WhatsApp
- [x] T016 [US1] Update `src/pages/pedidos/index.tsx` (or equivalent) to use `orderDeliveryStore` and render `OrderActionButtons`
- [x] T017 [US1] Apply legacy state mapping in order data adapter (`src/data/orderAdapter.ts` or equivalent) for existing orders
- [x] T018 [US1] Persist order state transitions and reasons to Firestore in `src/services/orderService.ts`
- [x] T019 [US1] Update order detail/history view to display transition reasons for canceled orders visible to client
- [x] T020 [US1] Add `aria-required` and `role="alert"` accessibility attributes to `ReasonModal` and `DefineFreteModal`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. A delivery order can be processed end-to-end.

---

## Phase 4: User Story 2 - Restruturação da Página de Configurações (Priority: P2)

**Goal**: Move establishment config from `/admin` to `/configuracoes`, turn `/admin` into a maintenance page, and split config into two sections with independent save buttons.

**Independent Test**: Navigate to `/admin` and see maintenance message. Navigate to `/configuracoes` and see two sections, each with its own save button. Edit and save one section without affecting the other.

### Implementation for User Story 2

- [x] T021 [US2] Implement `/admin` maintenance page in `src/pages/admin/index.tsx` with maintenance message
- [x] T022 [US2] Create `src/pages/configuracoes/index.tsx` page shell with two sections: "Informações do Estabelecimento" and "Definições"
- [x] T023 [P] [US2] Extract existing establishment config form into `src/components/configuracoes/EstablishmentInfoSection.tsx`
- [x] T024 [P] [US2] Create `src/components/configuracoes/DefinicoesSection.tsx` shell (preparation for US3)
- [x] T025 [US2] Add independent save button and handler to `EstablishmentInfoSection.tsx` persisting only establishment data
- [x] T026 [US2] Update navigation/sidebar links from `/admin` to `/configuracoes` where applicable
- [x] T027 [US2] Ensure `EstablishmentInfoSection.tsx` has proper `aria-required` on required fields and error messages with `role="alert"`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. `/admin` shows maintenance, `/configuracoes` shows two sections.

---

## Phase 5: User Story 3 - Redefinição de Senha do Administrador (Priority: P3)

**Goal**: Allow admin to reset the `admin@frutos.com` password from `/configuracoes/Definicoes` with current password, new password, and confirmation fields.

**Independent Test**: Go to `/configuracoes`, fill password fields correctly → success. Fill with mismatched confirmation → validation error. Fill with wrong current password → auth error.

### Implementation for User Story 3

- [x] T028 [US3] Implement password reset form inside `src/components/configuracoes/DefinicoesSection.tsx` with current password, new password, and confirm fields
- [x] T029 [US3] Add client-side validation in `DefinicoesSection.tsx` using `src/utils/validators.ts` (match confirmation, min 6 chars, 1 letter, 1 number)
- [x] T030 [US3] Implement Firebase Auth re-authentication and `updatePassword` in `src/services/authService.ts`
- [x] T031 [US3] Wire up independent save button in `DefinicoesSection.tsx` calling auth service with loading and error states
- [x] T032 [US3] Add accessibility attributes (`aria-required`, `aria-describedby`, `role="alert"`) to password form fields

**Checkpoint**: User Story 3 independently testable. Password can be reset from `/configuracoes`.

---

## Phase 6: User Story 4 - Coleta de Imagens no Histórico de Pedidos (Priority: P4)

**Goal**: Display product images for each item in the client order history at `/pedidos/{slug}`.

**Independent Test**: Open `/pedidos/{slug}` for a client with past orders. Each item shows the product image. Items without images show a placeholder.

### Implementation for User Story 4

- [x] T033 [US4] Update `src/types/order.ts` `ItemDePedido` interface to include optional `imagemUrl` field
- [x] T034 [US4] Implement image resolution logic in `src/services/productService.ts` to fetch product image URL by `produtoId` from catalog
- [x] T035 [US4] Update `src/pages/pedidos/[slug]/index.tsx` (or equivalent order detail page) to render product images for each order item
- [x] T036 [US4] Add empty/placeholder image state in `src/pages/pedidos/[slug]/index.tsx` when product has no image or image was removed from catalog

**Checkpoint**: User Story 4 independently testable. Order history shows product images.

---

## Phase 7: User Story 5 - Aumento do Tamanho de Imagem no Modal de Produtos (Priority: P5)

**Goal**: Increase product image size in the product detail modal to occupy a larger proportion of the modal area.

**Independent Test**: Open any product modal from the public catalog. The product image should occupy at least 40% of the visible modal area.

### Implementation for User Story 5

- [x] T037 [US5] Adjust Tailwind classes in `src/components/product/ProductModal.tsx` (or equivalent) to increase image container size (e.g., `w-full h-64` or responsive equivalent)
- [x] T038 [US5] Ensure image maintains aspect ratio and quality with `object-cover` and responsive breakpoints for mobile-first layout

**Checkpoint**: User Story 5 independently testable. Product modal displays larger images.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T039 [P] Run `npm run lint` and fix any issues across all modified files
- [x] T040 [P] Verify all `<img>` tags in modified components have descriptive `alt` attributes per Constitution Principle III
- [x] T041 [P] Verify contrast ratios and error message accessibility (icon + text, not color-only) across new modals and forms
- [x] T042 [P] Update `AGENTS.md` active plan reference to `specs/013-refactor-config-delivery/plan.md` if not already updated
- [ ] T043 Run quickstart.md validation scenarios manually and verify all 5 scenarios pass

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4 → P5)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — Independent, but shares `validators.ts` with US3
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — Depends on US2 for `DefinicoesSection.tsx` shell, but can be developed in parallel if shell is ready
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) — Completely independent
- **User Story 5 (P5)**: Can start after Foundational (Phase 2) — Completely independent

### Within Each User Story

- Models/types before components
- Components before page integration
- Core implementation before service integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks (T001-T003) can run in parallel
- All Foundational tasks (T004-T008) can run in parallel
- Once Foundational is done, all 5 user stories can start in parallel (if team capacity allows)
- Within US1: T010 and T011 can run in parallel
- Within US2: T023 and T024 can run in parallel
- US4 and US5 are entirely parallel to all other stories
- All Polish tasks (T039-T042) can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch independent component creation together:
Task: "T010 Create OrderActionButtons.tsx"
Task: "T011 Create DefineFreteModal.tsx"

# Then wire them up:
Task: "T012 Integrate ReasonModal into OrderActionButtons.tsx"
Task: "T016 Update pedidos page to use store and render buttons"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (delivery order flow)
4. **STOP and VALIDATE**: Test User Story 1 independently using quickstart Scenario 1
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (delivery flow)
   - Developer B: User Story 2 + 3 (config page + password)
   - Developer C: User Story 4 + 5 (history images + modal size)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify existing WhatsApp templates are reused as-is (per Assumptions)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All code, comments, and docstrings must be in Brazilian Portuguese (Constitution Principle IV)
- No wildcard imports (`*`) allowed (Constitution Principle IV)
