# Tasks: Admin Toggle Recursos

**Input**: Design documents from `specs/015-admin-toggle-recursos/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Não solicitados no spec — tasks de teste não incluídas.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Single Vite + React project at repository root
- All source files under `src/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Atualizar tipos e interfaces base antes de qualquer implementação

- [x] T001 Add `ativo?: boolean` to `Subcategoria` interface in `src/types/index.ts`
- [x] T002 [P] Add `ativo?: boolean` to `SubcategoriaItem` interface in `src/types/index.ts`
- [x] T003 [P] Add `aberto: boolean` and `somAtivo: boolean` to `EstabelecimentoAdmin` / `Estabelecimento` interface in `src/types/index.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 [P] Update mock data in `src/data/mock.ts` — add `ativo: true` to all mock Subcategoria and SubcategoriaItem objects
- [x] T005 [P] Update `estabelecimentoService.ts` in `src/services/estabelecimentoService.ts` — add `aberto` and `somAtivo` fields to save/read operations on `estabelecimento/config` document
- [x] T006 [P] Update `usePublicData` hook in `src/hooks/usePublicData.ts` — expose `aberto` field from estabelecimento in the returned data
- [x] T007 Create `useSettingsToggles` hook in `src/hooks/admin/useSettingsToggles.ts` — centralized read/write for `aberto` and `somAtivo` via `estabelecimentoService`

**Checkpoint**: Foundation ready — all 3 user stories can now start in parallel

---

## Phase 3: User Story 1 — Gerenciar visibilidade de subcategorias e itens (P1) 🎯 MVP

**Goal**: Admin pode ativar/inativar subcategorias inteiras ou itens individuais em produtos dinâmicos. Inativar subcategoria desativa todos os itens; reativar restaura itens que não foram inativados individualmente. Itens inativados que estão no carrinho do cliente são removidos com notificação.

**Independent Test**: Entrar no painel admin, inativar subcategoria → verificar itens inativos. Reativar → itens voltam. Inativar item individual → só ele é afetado.

### Implementation for User Story 1

- [x] T008 [P] [US1] Add `alternarAtivo` method to `dynamicProductService` in `src/services/dynamicProductService.ts` — supports toggling subcategoria (cascade) and individual item; preserves pre-cascade snapshot for restoration
- [x] T009 [P] [US1] Modify `useProdutoDinamico` hook in `src/hooks/admin/useProdutoDinamico.ts` — add toggle handlers for subcategoria and item active states
- [x] T010 [US1] Create `SubcategoriaToggle` component — toggle switch with Eye/EyeOff icons integrated directly into `SubcategoriaForm` and `SubcategoriaItemForm`
- [x] T011 [US1] Integrate toggle into the dynamic product editing view — `SubcategoriaForm` now exposes `onAlternarAtivoSubcategoria` and `onAlternarAtivoItem` props
- [x] T012 [US1] Add cart cleanup logic — `limparIndisponiveis` method added to `cartStore`, called in HomePage on data change, with console.warn logging

**Checkpoint**: US1 fully functional — admin toggles visibility, cart handles inactivated items

---

## Phase 4: User Story 2 — Alternar Aberto/Fechado (P2)

**Goal**: Admin alterna status Aberto/Fechado em admin/configuracoes. Cliente vê indicador no Header e não consegue finalizar pedidos quando Fechado.

**Independent Test**: Alternar para Fechado no admin → Header mostra "Fechado" em vermelho + ícone. Tentar enviar pedido → bloqueado. Alternar para Aberto → Header verde + pedidos liberados.

### Implementation for User Story 2

- [x] T013 [P] [US2] Add Aberto/Fechado toggle section in `src/pages/admin/ConfiguracoesPage.tsx` — toggle switch labeled "Estabelecimento Aberto" that calls `useSettingsToggles` to save `aberto` field
- [x] T014 [US2] Add Aberto/Fechado indicator in `src/components/Header.tsx` — badge with CheckCircle/XCircle + text "Aberto" (text-green-500) / "Fechado" (text-red-500), read from `estabelecimento.aberto`
- [x] T015 [US2] Block order submission when closed — `handleEnviarPedido` checks `aberto`, `podeEnviar` returns false when closed, modal shows alert banner, FloatingCart shows alert on click

**Checkpoint**: US2 fully functional — admin toggles status, client sees indicator, orders blocked when closed

---

## Phase 5: User Story 3 — Notificação sonora de novos pedidos (P3)

**Goal**: Admin ativa/desativa notificação sonora em admin/configuracoes. Quando ativa, pedido.mp3 toca na aba que detectar o novo pedido primeiro. Múltiplas abas coordenadas via BroadcastChannel.

**Independent Test**: Ativar som no admin → fazer pedido como cliente → som toca no admin. Desativar → som não toca. Abrir 2 abas admin → som toca em apenas uma.

### Implementation for User Story 3

- [x] T016 [P] [US3] Add "Notificação sonora" toggle section in `src/pages/admin/ConfiguracoesPage.tsx` — toggle switch labeled "Som de novo pedido" that calls `useSettingsToggles` to save `somAtivo` field
- [x] T017 [US3] Modify `useAdminPedidos` hook in `src/hooks/admin/useAdminPedidos.ts` — before playing `new Audio('/songs/pedido.mp3')`, check `somAtivo` from `estabelecimentoService.getCurrent()`
- [x] T018 [US3] Implement BroadcastChannel coordination in `useAdminPedidos.ts` — when playing, broadcasts `{ type: 'played', timestamp }` to `diskfood-sound` channel; other tabs skip if `Date.now() - ultimoSomTocado < 2000ms`

**Checkpoint**: US3 fully functional — sound toggle works, multi-tab coordination prevents echo

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalização, verificações e garantia de qualidade

- [x] T019 Verify toggle failure behavior across all 3 features — toggle reverts via `try/catch` in `useSettingsToggles` and `alternarAtivo` in `dynamicProductService`; `role="alert"` on error messages in `ConfiguracoesPage.tsx`
- [x] T020 Verify accessibility of Aberto/Fechado indicator — `Header.tsx` renders both `CheckCircle`/`XCircle` icon and text "Aberto"/"Fechado" with semantic colors and `aria-hidden="true"` on icons
- [x] T021 Run `npm run lint` and `npm run typecheck` — typecheck passes, lint shows 0 new errors (remaining 8 errors are pre-existing)
- [x] T022 Run `npm run build` — production build succeeds (`dist/` generated)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational — can proceed in parallel
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: No dependencies on other stories — can start after Foundation
- **US2 (P2)**: No dependencies on other stories — can start after Foundation
- **US3 (P3)**: No dependencies on other stories — can start after Foundation

### Parallel Opportunities

| Phase | Parallel Tasks | Why |
|-------|---------------|-----|
| Setup | T002, T003 | Different fields in same file (`types/index.ts`) — conflicts expected, do sequentially: T001 → T002 + T003 |
| Foundational | T004, T005, T006 | Different files: mock.ts, estabelecimentoService.ts, usePublicData.ts |
| US1 | T008, T009 | Different files: dynamicProductService.ts, useProdutoDinamico.ts |
| US1 | T010 → T011 | Sequential: component creation before integration |
| US2 | T013 → T014, T015 | T013 (admin config) independent from T014 (Header) + T015 (HomePage) |
| US3 | T016 → T017 → T018 | Sequential within story |

### Implementation Strategy

**MVP First (US1 only)**:
1. Phase 1: Setup
2. Phase 2: Foundational
3. Phase 3: US1 — Subcategoria/Item toggle
4. STOP and validate per quickstart.md
5. Add US2 and US3 incrementally

**Incremental Delivery**:
1. Setup + Foundational → Foundation ready
2. US1 → Test independently (MVP!) → Deploy/Demo
3. US2 → Test independently → Deploy/Demo
4. US3 → Test independently → Deploy/Demo

### Parallel Execution Examples

```bash
# Phase 2 — parallel:
Task: "Update mock data in src/data/mock.ts"
Task: "Update estabelecimentoService in src/services/estabelecimentoService.ts"
Task: "Update usePublicData hook in src/hooks/usePublicData.ts"

# Phase 3 (US1) — parallel:
Task: "Add alternarAtivo to dynamicProductService in src/services/dynamicProductService.ts"
Task: "Modify useProdutoDinamico in src/hooks/admin/useProdutoDinamico.ts"
```
