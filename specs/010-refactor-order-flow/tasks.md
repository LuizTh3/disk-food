---

description: "Task list for order flow refactor feature"

---

# Tasks: Refatoração do Fluxo de Pedidos

**Input**: Design documents from `/specs/010-refactor-order-flow/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Not requested in feature specification — test tasks omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Paths shown assume single project (`src/` at root) per plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Entender a base de código existente antes das modificações

- [X] T001 Read and understand existing admin components: `src/components/admin/AdminPedidoCard.tsx`, `src/components/admin/AdminPedidoModal.tsx`, `src/pages/AdminPedidosPage.tsx`, `src/hooks/admin/useAdminPedidos.ts`
- [X] T002 Read and understand existing utilities: `src/utils/formatters.ts` (phone mask), `src/utils/adminWhatsApp.ts` (templates), `src/utils/validators.ts` (validation), `src/services/pedidoService.ts`
- [X] T003 Read and understand existing types: `src/types/index.ts` (StatusPedido, Pedido, ItemPedidoFirestore, Endereco)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Nenhum — o projeto já está configurado e funcional. As USs modificam componentes existentes de forma incremental.

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — Admin visualiza resumo do pedido na lista (Priority: P1) 🎯 MVP

**Goal**: Cada card na lista de pedidos exibe número, data/horário, nome do cliente, resumo de produtos, total, status e botão expandir.

**Independent Test**: Renderizar a lista de pedidos e verificar que cada card contém: "Pedido #N", data/horário pt-BR, "Cliente: [nome]", produtos em "Nx [nome]", "Total: R$ X.XX", badge de status, botão "Expandir".

### Implementation for User Story 1

- [X] T004 [US1] Add client name resolution in `src/components/admin/AdminPedidoCard.tsx` — buscar nome do cliente a partir de `usuarioId` ou do próprio pedido; substituir hardcoded `---`
- [X] T005 [US1] Verify resumo de itens display in `src/components/admin/AdminPedidoCard.tsx` — confirmar que `Nx [nome], ...` já está sendo gerado corretamente; ajustar se necessário
- [X] T006 [US1] Verificar acessibilidade do card: `aria-label` no botão "Expandir", contraste de cores do status badge

**Checkpoint**: AdminPedidoCard exibe todas as informações requeridas. US1 funcional e testável independentemente.

---

## Phase 4: User Story 2 — Admin visualiza detalhes completos ao expandir pedido (Priority: P1)

**Goal**: Ao expandir, o modal exibe itens com itensFilhos, endereço com ponto de referência, valores discriminados.

**Independent Test**: Expandir pedido com produto dinâmico e verificar filhos exibidos com subcategoria e valor; expandir pedido com delivery e verificar referência.

### Implementation for User Story 2

- [X] T007 [P] [US2] Add display of `itensFilhos` in `src/components/admin/AdminPedidoModal.tsx` — renderizar itens filhos abaixo do item pai com `subcategoriaTitulo`, `itemNome`, `precoCobrado` (se > 0) e `quantidade`
- [X] T008 [P] [US2] Add display of `enderecoEntrega.referencia` in `src/components/admin/AdminPedidoModal.tsx` — exibir "Ponto de referência: [referencia]" logo após endereço, condicional (só se existir)
- [X] T009 [P] [US2] Add display of client name in `src/components/admin/AdminPedidoModal.tsx` — resolver nome do cliente e exibir no cabeçalho do modal
- [X] T010 [US2] Verificar acessibilidade do modal: `role="dialog"`, `aria-label`, foco gerenciado ao abrir/fechar

**Checkpoint**: Modal de detalhes exibe todos os campos requeridos. US2 funcional e testável.

---

## Phase 5: User Story 3 — Admin edita frete durante preparo (Priority: P2)

**Goal**: Quando status é `em_preparo` e modalidade delivery, admin pode editar o valor do frete (>= R$ 0,00; 0 = "Grátis").

**Independent Test**: Colocar pedido delivery em `em_preparo`, editar frete para R$ 5,00, verificar total recalc; editar para R$ 0,00, verificar "Frete: Grátis"; verificar que edição não aparece em outros status.

### Implementation for User Story 3

- [X] T011 [P] [US3] Create `src/components/admin/FreightEditor.tsx` — input numérico com valor mínimo R$ 0,00; exibir "Frete: Grátis" quando valor = 0; rejeitar valores negativos; callbacks `onSalvar(novoValor)` e `onCancelar`
- [X] T012 [P] [US3] Add accessibility to FreightEditor: `aria-required` no input, `role="alert"` em erro de valor negativo
- [X] T013 [US3] Integrate FreightEditor into `src/components/admin/AdminPedidoModal.tsx` — exibir quando status = `em_preparo` e modalidade = delivery; ao salvar chamar `pedidoService.atualizarTaxaEntrega` e recalcular `total = subtotal + novoFrete`
- [X] T014 [US3] Ensure freight edit is hidden in all other statuses (aguardando, saiu_para_entrega, etc.) and when modalidade = retirada

**Checkpoint**: Freight editor funcional. US3 testável independentemente.

---

## Phase 6: User Story 4 — Admin cancela pedido em qualquer status (Priority: P2)

**Goal**: Botão "Cancelar" em todos os status exceto "Entregue"/"Retirado"; motivo obrigatório; sem notificação automática; "Entrar em contato" reaparece após cancelar.

**Independent Test**: Colocar pedido em `em_preparo`, cancelar com motivo, verificar status cancelado; tentar cancelar sem motivo → erro; após cancelado, botão "Entrar em contato" visível.

### Implementation for User Story 4

- [X] T015 [P] [US4] Create `src/components/admin/CancelOrderModal.tsx` — modal com campo motivo (texto livre, obrigatório), botões "Confirmar" e "Voltar"; acessibilidade: `role="alertdialog"`, `aria-required="true"` no campo motivo, `aria-describedby` para erro, `role="alert"` em erro de campo vazio, foco gerenciado
- [X] T016 [US4] Update `src/components/admin/AdminPedidoModal.tsx` — substituir lógica inline de cancelamento por uso do `CancelOrderModal`; exibir botão "Cancelar" em todos os status exceto `entregue` e `retirado`; exibir "Entrar em contato" em `entregue`, `retirado` e `cancelado`; exibir "Cliente" em todos os status; ao cancelar, status muda para `cancelado` e `motivoCancelamento` é salvo
- [X] T017 [US4] Ensure botão "Entrar em contato" reaparece após cancelamento em `src/components/admin/AdminPedidoModal.tsx`
- [X] T018 [P] [US4] Ensure botão "Cliente" funciona em todos os status em `src/components/admin/AdminPedidoModal.tsx` — chamar `handleCliente` independente do status

**Checkpoint**: Cancelamento funcional em todos os status permitidos. US4 testável independentemente.

---

## Phase 7: User Story 5 — Cliente insere telefone sem parênteses (Priority: P2)

**Goal**: Campo de contato no checkout aceita formato `XX XXXXX-XXXX` (sem parênteses), tanto manual quanto preenchimento automático.

**Independent Test**: Digitar "68 99973-9841" no campo de contato → formato "68 99973-9841"; preencher perfil → mesmo formato.

### Implementation for User Story 5

- [X] T019 [US5] Update `aplicarMascaraTelefone` in `src/utils/formatters.ts` — alterar formato de `(XX) XXXXX-XXXX` para `XX XXXXX-XXXX` (remover parênteses)
- [X] T020 [P] [US5] Update `maxLength` and mask references in `src/components/DeliveryForm.tsx` — campo contato: ajustar para novo formato
- [X] T021 [P] [US5] Update `maxLength` and mask references in `src/components/PickupForm.tsx` — campo contato: ajustar para novo formato
- [X] T022 [US5] Verify `validarContato` in `src/utils/validators.ts` — confirmar que validação (mín. 10 dígitos) continua funcionando com novo formato
- [X] T023 [P] [US5] Verify auto-preenchimento do telefone em `src/pages/HomePage.tsx` — garantir que formato sem parênteses é aplicado corretamente ao carregar perfil

**Checkpoint**: Telefone formatado sem parênteses em toda a interface do cliente. US5 testável.

---

## Phase 8: User Story 6 — Admin envia mensagens reformuladas ao cliente (Priority: P2)

**Goal**: Mensagens WhatsApp reformuladas com templates especificados, enviadas via `wa.me`.

**Independent Test**: Clicar "Entrar em Contato" → texto termina em "Total: R$X"; clicar "Cliente" em `em_preparo` → texto com itens, pagamento, endereço, referência; avançar status → templates corretos.

### Implementation for User Story 6

- [X] T024 [US6] Reformulate `gerarMensagemContato` in `src/utils/adminWhatsApp.ts` — template: saudação, itens detalhados com subcategorias e valores, encerrar em "Total: R$X" (sem informações extras)
- [X] T025 [US6] Reformulate `gerarMensagemRecebimento` in `src/utils/adminWhatsApp.ts` — template: saudação, confirmação recebimento, #N, itens detalhados, forma pagamento, endereço, ponto de referência (condicional), agradecimento
- [X] T026 [P] [US6] Reformulate `gerarMensagemEntrega` in `src/utils/adminWhatsApp.ts` — template: "Oba, [nome]! O seu pedido já saiu para entrega!" + agradecimento
- [X] T027 [P] [US6] Reformulate `gerarMensagemRetirada` in `src/utils/adminWhatsApp.ts` — template: "Oba, [nome]! O seu pedido já está pronto para retirada!" + agradecimento
- [X] T028 [US6] Integrate templates reformulados em `src/components/admin/AdminPedidoModal.tsx` — garantir que `handleContato`, `handleCliente`, `handleEnviarEntrega` e `handleEnviarRetirada` usem os novos templates

**Checkpoint**: Mensagens WhatsApp reformuladas. US6 testável independentemente.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Verificações finais e garantia de qualidade

- [X] T029 [P] Run `tsc --noEmit` — zero erros de tipo
- [X] T030 [P] Run `npm run lint` — zero novos erros
- [X] T031 Run `npm run build` — build bem-sucedido
- [X] T032 Final review: verificar acessibilidade (aria attributes, contraste, role) em todos os componentes novos/modificados
- [X] T033 Run quickstart.md validation — todos os cenários de validação executados com sucesso

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — understand existing code first
- **User Stories (Phase 3+)**: Each US modifies separate or minimally overlapping files:
  - US1: `AdminPedidoCard.tsx` only
  - US2: `AdminPedidoModal.tsx` only
  - US3: `FreightEditor.tsx` (new) + `AdminPedidoModal.tsx`
  - US4: `CancelOrderModal.tsx` (new) + `AdminPedidoModal.tsx`
  - US5: `formatters.ts` + `DeliveryForm.tsx` + `PickupForm.tsx` + `HomePage.tsx`
  - US6: `adminWhatsApp.ts` only
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 1 — No dependencies on other stories
- **US2 (P1)**: Can start after Phase 1 — No dependencies on other stories (different file)
- **US3 (P2)**: Can start after Phase 2 — Both US3 and US4 modify `AdminPedidoModal.tsx`, so they are sequential:
  - US3 first (adds freight editing section)
  - US4 second (replaces cancel logic with CancelOrderModal)
  - Or: US4 first, then US3 — either order works as long as they're not simultaneous
- **US4 (P2)**: See US3 — shares `AdminPedidoModal.tsx`
- **US5 (P2)**: Can start after Phase 1 — independent from all admin stories
- **US6 (P2)**: Can start after Phase 1 — independent; templates integrate into `AdminPedidoModal.tsx`, so schedule after or alongside US2/US3/US4

### Within Each User Story

- Core implementation before verification
- Story complete before moving to next priority

### Parallel Opportunities

- US1 and US2 can run in parallel (different files: `AdminPedidoCard.tsx` vs `AdminPedidoModal.tsx`)
- US5 can run in parallel with any admin story (cliente-side only)
- US6 template reformulation can run in parallel with admin stories (only `adminWhatsApp.ts`); integration into `AdminPedidoModal.tsx` (T028) needs US2/US4 to be at least partially done
- Within each US: tasks marked [P] can run in parallel
- US3 and US4 share `AdminPedidoModal.tsx` — must be sequential (either order)

---

## Parallel Example: User Story 1

```bash
# Single task for US1 — can run alone as the only change
Task: "Add client name resolution in src/components/admin/AdminPedidoCard.tsx"
```

## Parallel Example: User Story 2

```bash
# All [P] tasks for US2 can run together:
Task: "Add display of itensFilhos in src/components/admin/AdminPedidoModal.tsx"
Task: "Add display of enderecoEntrega.referencia in src/components/admin/AdminPedidoModal.tsx"
Task: "Add display of client name in src/components/admin/AdminPedidoModal.tsx"
```

## Parallel Example: Multiple Stories

```bash
# US1, US2, and US5 can all run in parallel:
Task: "T004 [US1] Add client name in AdminPedidoCard.tsx"
Task: "T007 [P] [US2] Add filhos display in AdminPedidoModal.tsx"
Task: "T019 [US5] Update phone mask in formatters.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 and 2 — both P1)

1. Complete Phase 1: Setup (understand codebase)
2. Complete Phase 3: User Story 1 (card summary)
3. Complete Phase 4: User Story 2 (detail expansion)
4. **STOP and VALIDATE**: Both P1 stories independently testable
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + P1 stories → MVP ready
2. Add P2 stories (US3, US4, US5, US6) → Test independently → Deploy/Demo
3. Each story adds value without breaking previous stories

### Parallel Strategy

With single developer:
1. Complete US1 → US2 → US3 → US4 → US5 → US6 (sequential)
2. US5 can be done at any time (independent)

With multiple developers:
1. Developer A: US1 + US2 (P1 admin)
2. Developer B: US5 (P5 client phone) + US6 (WhatsApp templates)
3. Developer C: US3 + US4 (P2 admin) — sequential on AdminPedidoModal
4. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group (using `/speckit.git.commit`)
- Stop at any checkpoint to validate story independently
- Accessibility (Constitution III) is NON-NEGOTIABLE — every component must have proper aria attributes, role, contrast
- Code in pt-BR (Constitution IV)
- No test tasks requested; not included
