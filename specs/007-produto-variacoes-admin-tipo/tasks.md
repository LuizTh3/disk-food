# Tasks: Variações de Produto e Comportamento por Tipo de Pedido no Admin

**Input**: Design documents from `specs/007-produto-variacoes-admin-tipo/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/, quickstart.md

**Tests**: Tests are OPTIONAL for this feature — no explicit test tasks generated.

**Organization**: Tasks grouped by user story. US1 and US2 are client-facing and coupled via the `ProductDetailModal`; US3 and US4 are admin-facing and coupled via `AdminPedidoModal`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

The project is already initialized (React + Vite + TypeScript). No additional setup required.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Update TypeScript types to support product variations across the entire system.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T001 [P] Add `temVariacoes?: boolean` and `variacoes?: Variacao[]` to `ItemCardapio` in `src/types/index.ts`
- [x] T002 [P] Add `nomeVariacao?: string` and `precoUnitario?: number` to `ItemCarrinho` in `src/types/index.ts`
- [x] T003 [P] Add `nomeVariacao?: string` to `ItemPedido` and `ItemPedidoFirestore` in `src/types/index.ts`

**Checkpoint**: Types compile without errors. All downstream files still build (backward-compatible optional fields).

---

## Phase 3: User Story 2 — Modal de Detalhes do Produto (Priority: P1)

**Goal**: Create a unified product detail modal (iFood-style) that displays expanded photo, full description, variations (if any), and quantity selector for all products.

**Independent Test**: Click on any product photo/name in the public menu. Verify the modal opens with correct data: enlarged photo, full description, price, and quantity selector. For products with variations, verify a radio group of variations is shown with base price selected by default.

### Implementation for User Story 2

- [x] T004 [US2] Create `ProductDetailModal` component in `src/components/ProductDetailModal.tsx` with props: `item`, `isOpen`, `onClose`, `onAdicionar`
- [x] T005 [P] [US2] Update `ItemCard.tsx` to open `ProductDetailModal` when clicking photo, name, or description
- [x] T006 [P] [US2] Update `ItemCard.tsx` button "+" to open `ProductDetailModal` for products with `temVariacoes === true`; keep direct add for products without variations

**Checkpoint**: Clicking any product opens the modal. Products with variations show the variation radio group. Products without variations show only description, price, and quantity selector.

---

## Phase 4: User Story 1 — Seleção de Variações no Carrinho (Priority: P1) 🎯 MVP

**Goal**: Allow customers to select a product variation and quantity before adding to cart. Variations are merged in the cart (same variation sums quantities). Order creation and display include variation names.

**Independent Test**: Add a product with variations to the cart via the modal. Verify the cart shows the correct variation name and price. Add the same variation again and verify quantities sum. Complete an order and verify the order detail shows the variation name.

### Implementation for User Story 1

- [x] T007 [US1] Update `cartStore.ts` `adicionar` method to accept `(itemId, quantidade, nomeVariacao?, precoUnitario?)` and merge quantities for existing `itemId`
- [x] T008 [P] [US1] Update `cartStore.ts` `subtotal` to use `precoUnitario` from `ItemCarrinho` when available; fallback to `menuItens` lookup
- [x] T009 [P] [US1] Update `cartStore.ts` `obterItensComDetalhes` to return `nomeVariacao` and `precoUnitario` in each `ItemPedido`
- [x] T010 [P] [US1] Update `src/pages/HomePage.tsx` `handleEnviarPedido` to map `nomeVariacao` into `ItemPedidoFirestore` when creating the order
- [x] T011 [P] [US1] Update `src/components/OrderDetailItem.tsx` to display `nomeVariacao` concatenated to the product name when present
- [x] T012 [P] [US1] Update `src/components/OrderDetail.tsx` `handleAdicionarAoCarrinho` to preserve `nomeVariacao` when re-adding items to cart

**Checkpoint**: At this point, US1 and US2 should both be functional. Customer can click a product → modal opens → select variation/quantity → add to cart → cart merges duplicates → order is created with variation info.

---

## Phase 5: User Story 3 — Comportamento do Admin para Pedidos Retirada (Priority: P1)

**Goal**: Adapt the admin panel so pickup (`retirada`) orders do not show freight fields, do not ask for freight on accept, use correct button labels, and send the correct WhatsApp message.

**Independent Test**: Create a `retirada` order. In `/admin/pedidos`, verify the card shows "Retirada" badge. Open the modal: verify no freight field, total equals subtotal. Click "Receber pedido": verify it goes directly to `em_preparo` without freight input. Click "Pronto para retirada": verify WhatsApp opens with "pronto para retirada" message. Click "Finalizar retirada": verify status becomes `retirado` with no WhatsApp.

### Implementation for User Story 3

- [x] T013 [P] [US3] Update `src/components/admin/AdminPedidoCard.tsx` to display a "Retirada" or "Entrega" modality badge on each order card
- [x] T014 [US3] Update `src/components/admin/AdminPedidoModal.tsx` to conditionally hide the "Frete" field and subtotal line when `pedido.modalidade === 'retirada'`
- [x] T015 [P] [US3] Update `src/components/admin/AdminPedidoModal.tsx` `handleReceber` to skip the freight input step for `retirada` orders (go directly `aguardando` → `em_preparo`)
- [x] T016 [P] [US3] Update `src/components/admin/AdminPedidoModal.tsx` `handleEnviarEntrega` to open WhatsApp with `gerarMensagemRetirada` when `modalidade === 'retirada'`
- [x] T017 [P] [US3] Update `src/components/admin/AdminPedidoModal.tsx` `handleFinalizar` to ensure no WhatsApp is opened for final statuses (`retirado`, `entregue`)
- [x] T018 [P] [US3] Update `src/components/admin/AdminPedidoModal.tsx` item list to display `{quantidade}x {nome} - {nomeVariacao}` when `nomeVariacao` is present
- [x] T019 [P] [US3] Create `gerarMensagemRetirada(pedido, nomeCliente)` in `src/utils/adminWhatsApp.ts`
- [x] T020 [P] [US3] Update `gerarMensagemRecebimento` in `src/utils/adminWhatsApp.ts` to omit the freight line when `pedido.modalidade === 'retirada'`
- [x] T021 [P] [US3] Update `src/services/pedidoService.ts` `atualizarTaxaEntrega` to early-return (no-op) when the order modality is `retirada`

**Checkpoint**: Pickup orders flow correctly in the admin panel without freight references. WhatsApp messages are correct for each transition.

---

## Phase 6: User Story 4 — Comportamento do Admin para Pedidos Entrega (Priority: P1)

**Goal**: Ensure the existing delivery order flow remains fully functional (frete field, freight prompt on accept, "Enviar para entrega" button, delivery WhatsApp message, "Finalizar entrega" → `entregue`).

**Independent Test**: Create a `delivery` order. In `/admin/pedidos`, verify the card shows "Entrega" badge. Open the modal: verify freight field is shown. Click "Receber pedido": verify freight input appears and total updates. Click "Enviar para entrega": verify WhatsApp opens with "saiu para entrega" message. Click "Finalizar entrega": verify status becomes `entregue` with no WhatsApp.

### Implementation for User Story 4

- [x] T022 [US4] Verify `src/components/admin/AdminPedidoModal.tsx` still shows the freight field for `delivery` orders
- [x] T023 [US4] Verify `src/components/admin/AdminPedidoModal.tsx` `handleReceber` still prompts for freight input and calls `atualizarTaxaEntrega` for `delivery` orders
- [x] T024 [US4] Verify `src/components/admin/AdminPedidoModal.tsx` "Enviar para entrega" button opens WhatsApp with `gerarMensagemEntrega` for `delivery` orders
- [x] T025 [US4] Verify `src/components/admin/AdminPedidoModal.tsx` "Finalizar entrega" sets status to `entregue` and does not open WhatsApp

**Checkpoint**: Delivery order flow is preserved without regressions. Both `retirada` and `delivery` modalities work correctly in the admin panel.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Build verification, manual validation, and final adjustments.

- [x] T026 [P] Run `npm run build` and fix any TypeScript errors
- [ ] T027 [P] Validate all scenarios from `specs/007-produto-variacoes-admin-tipo/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — project already initialized.
- **Foundational (Phase 2)**: No dependencies — pure type updates. **BLOCKS all user stories**.
- **User Story 2 (Phase 3)**: Depends on Phase 2. Creates the modal UI component.
- **User Story 1 (Phase 4)**: Depends on Phase 2 + Phase 3. Integrates modal with cart and order flow.
- **User Story 3 (Phase 5)**: Depends on Phase 2. Admin-side changes; can run in parallel with Phases 3–4.
- **User Story 4 (Phase 6)**: Depends on Phase 5. Regression verification of delivery flow after retirada changes.
- **Polish (Phase 7)**: Depends on all user stories being complete.

### User Story Dependencies

- **US2 (Modal UI)**: Can start after Phase 2. No dependency on other stories.
- **US1 (Cart Integration)**: Can start after Phase 2 + US2. Depends on the modal existing.
- **US3 (Admin Retirada)**: Can start after Phase 2. Independent of US1/US2.
- **US4 (Admin Entrega)**: Can start after US3. Verifies delivery regressions.

### Within Each User Story

- **US2**: T004 (create modal) → T005 + T006 (wire into ItemCard) [parallel]
- **US1**: T007 (cartStore adicionar) → T008 + T009 (subtotal + obterItensComDetalhes) [parallel] → T010 + T011 + T012 (order flow + display) [parallel]
- **US3**: T014 (modal structure) → T015 + T016 + T017 + T018 (modal handlers + display) [parallel]. T013, T019, T020, T021 can run in parallel with T014.
- **US4**: T022 → T023 → T024 → T025 (sequential verification)

### Parallel Opportunities

- **Phase 2**: All type updates (T001, T002, T003) can be done in parallel.
- **After Phase 2**: US2 (client modal) and US3 (admin retirada) can be implemented in parallel by different developers.
- **After US2**: T005 and T006 (ItemCard wiring) can run in parallel.
- **After T007**: T008 and T009 (cartStore methods) can run in parallel.
- **After T009**: T010, T011, T012 (order/display updates) can run in parallel.
- **During US3**: T013 (AdminPedidoCard), T019 (adminWhatsApp new function), T020 (adminWhatsApp update), T021 (pedidoService) can run in parallel with T014 (AdminPedidoModal structure).
- **Polish**: T026 and T027 can run in parallel.

---

## Parallel Example: Phase 2 + US2 + US3

```bash
# Phase 2 (Foundational) — all in parallel:
Task: "T001 Add temVariacoes/variacoes to ItemCardapio in src/types/index.ts"
Task: "T002 Add nomeVariacao/precoUnitario to ItemCarrinho in src/types/index.ts"
Task: "T003 Add nomeVariacao to ItemPedido/ItemPedidoFirestore in src/types/index.ts"

# After Phase 2, launch US2 and US3 in parallel:
Task: "T004 Create ProductDetailModal in src/components/ProductDetailModal.tsx"
Task: "T014 Update AdminPedidoModal conditional freight rendering"
Task: "T013 Update AdminPedidoCard modality badge"
Task: "T019 Create gerarMensagemRetirada in src/utils/adminWhatsApp.ts"
```

---

## Implementation Strategy

### MVP First (US2 + US1 Only)

1. Complete Phase 2: Foundational (type updates)
2. Complete Phase 3: US2 (modal UI)
3. Complete Phase 4: US1 (cart integration)
4. **STOP and VALIDATE**: Test client flow end-to-end (modal → cart → order)
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Phase 2 → Foundation ready
2. Add US2 + US1 → Client can select variations → Deploy/Demo (MVP!)
3. Add US3 → Admin handles pickup orders correctly → Deploy/Demo
4. Add US4 → Verify delivery regression → Deploy/Demo
5. Add Phase 7 → Build + validation → Final deploy

### Parallel Team Strategy

With multiple developers:

1. Developer A: Phase 2 (types) — blocks everything, do first
2. Once Phase 2 is done:
   - Developer A: US2 (modal) → US1 (cart integration)
   - Developer B: US3 (admin retirada) → US4 (admin entrega verification)
3. Both tracks meet at Phase 7 (build + validation)

---

## Notes

- [P] tasks = different files, no dependencies on other incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
