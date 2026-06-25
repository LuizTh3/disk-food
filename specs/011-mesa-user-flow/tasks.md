# Tasks: Perfil do Usuário, Mesas e Fluxo de Pedidos

**Input**: Design documents from `/specs/011-mesa-user-flow/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/

**Tests**: Tests are NOT generated — the user did not request TDD. Test tasks are excluded unless explicitly needed for verification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure — no changes needed since project already initialized.

No setup tasks required. Project already has all dependencies installed and configured.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core type and data model changes that MUST be complete before ANY user story can be implemented.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T001 Adicionar interface `Mesa` ao tipo `TipoPedido` em `src/types/index.ts`: `'mesa' | 'delivery'` (remover `'retirada'`)
- [x] T002 Adicionar status `'finalizado'` ao tipo `StatusPedido` e remover `'pronto_para_retirada'` e `'retirado'` em `src/types/index.ts`
- [x] T003 Adicionar campos `mesaId?: string` e `mesaIdentificador?: string` à interface `Pedido` em `src/types/index.ts`
- [x] T004 Adicionar interface `Mesa` em `src/types/index.ts` com campos: `id`, `identificador`, `ordem`, `createdAt`, `updatedAt`
- [x] T005 [P] Adicionar dados mockados de mesas em `src/data/mock.ts` (array de 3-5 mesas de exemplo)
- [x] T006 [P] Atualizar `src/utils/formatadores.ts` com formatação para status `finalizado` e `em_preparo` em pt-BR
- [x] T007 [P] Atualizar `src/utils/validators.ts` com função `validarIdentificadorMesa` (obrigatório, sem duplicatas)

**Checkpoint**: Foundation ready — user story implementation can now begin.

---

## Phase 3: User Story 1 - Perfil do Cliente (Priority: P1) 🎯 MVP

**Goal**: Cliente pode visualizar e editar Nome, Número de Contato e Endereço em uma tela acessível pelo menu horizontal.

**Independent Test**: Logar, acessar perfil, alterar nome, salvar, recarregar e verificar persistência.

### Implementation for User Story 1

- [x] T008 [P] [US1] Adicionar método `atualizarNome(nome: string)` e `atualizarContato(contato: string)` ao `userStore` em `src/store/userStore.ts`
- [x] T009 [US1] Criar página `PerfilPage.tsx` em `src/pages/PerfilPage.tsx` com formulário de perfil (Nome, Contato, Endereço)
- [x] T010 [P] [US1] Criar componente `PerfilForm.tsx` em `src/components/cliente/PerfilForm.tsx` com validação de campos obrigatórios e `aria-required="true"`
- [x] T011 [P] [US1] Adicionar link "Perfil" no menu horizontal do Header em `src/components/cliente/Header.tsx` (visível apenas quando logado)
- [x] T012 [US1] Adicionar rota `/perfil` em `src/App.tsx` para a página PerfilPage

**Checkpoint**: Cliente consegue acessar e editar dados do perfil.

---

## Phase 4: User Story 2 - Logout (Priority: P1)

**Goal**: Cliente pode sair da conta via menu lateral com modal de confirmação. Carrinho é limpo ao sair.

**Independent Test**: Estando logado, abrir sidebar, clicar "Sair", confirmar modal, verificar que foi desconectado e carrinho foi limpo.

### Implementation for User Story 2

- [x] T013 [P] [US2] Atualizar `userStore.logout()` em `src/store/userStore.ts` para também chamar `cartStore.limpar()`
- [x] T014 [US2] Criar componente `LogoutButton.tsx` em `src/components/cliente/LogoutButton.tsx` com botão "Sair" no menu lateral
- [x] T015 [US2] Criar componente `LogoutConfirmModal.tsx` em `src/components/cliente/LogoutConfirmModal.tsx` com `role="alertdialog"`, mensagem "Tem certeza que deseja sair?", botões "Cancelar" e "Sair"
- [x] T016 [US2] Adicionar `LogoutButton` ao `Sidebar.tsx` em `src/components/cliente/Sidebar.tsx`

**Checkpoint**: Cliente consegue sair da conta com confirmação e limpeza do carrinho.

---

## Phase 5: User Story 3 - Admin CRUD Mesas (Priority: P1)

**Goal**: Administrador pode visualizar, cadastrar, editar e excluir mesas na tela "Mesas" do painel admin.

**Independent Test**: Acessar `/admin/mesas`, cadastrar mesa "05", editar para "06", excluir, verificar remoção.

### Implementation for User Story 3

- [ ] T017 [US3] Criar hook `useMesas.ts` em `src/hooks/useMesas.ts` com operações CRUD (dados mockados inicialmente, preparado para Firestore)
- [ ] T018 [P] [US3] Criar página `AdminMesasPage.tsx` em `src/pages/AdminMesasPage.tsx` com layout admin
- [ ] T019 [P] [US3] Criar componente `MesaList.tsx` em `src/components/admin/MesaList.tsx` com lista de mesas, estados loading/empty/error
- [ ] T020 [P] [US3] Criar componente `MesaForm.tsx` em `src/components/admin/MesaForm.tsx` com formulário de cadastro/edição, validação de duplicatas, `aria-required="true"`
- [ ] T021 [US3] Criar componente `MesaDeleteConfirm.tsx` em `src/components/admin/MesaDeleteConfirm.tsx` com modal de confirmação e verificação de pedidos ativos
- [ ] T022 [P] [US3] Adicionar link "Mesas" ao `AdminSidebar.tsx` em `src/components/admin/AdminSidebar.tsx`
- [ ] T023 [US3] Adicionar rota `/admin/mesas` em `src/App.tsx` apontando para `AdminMesasPage`

**Checkpoint**: Admin consegue gerenciar mesas (CRUD completo).

---

## Phase 6: User Story 4 - Pedido Tipo Mesa (Priority: P1)

**Goal**: Cliente pode selecionar modalidade "Mesa" ao finalizar pedido, escolher mesa cadastrada, informar contato/nome/observações.

**Independent Test**: Adicionar item ao carrinho, finalizar, selecionar Mesa, escolher mesa "05", preencher dados, confirmar, verificar pedido tipo Mesa no admin.

### Implementation for User Story 4

- [ ] T024 [P] [US4] Atualizar `OrderTypeSelector.tsx` em `src/components/cliente/OrderTypeSelector.tsx`: substituir opção "Retirada" por "Mesa" com ícone de mesa
- [ ] T025 [P] [US4] Criar componente `MesaSelector.tsx` em `src/components/shared/MesaSelector.tsx` com select dropdown de mesas cadastradas e estado "Nenhuma mesa disponível"
- [ ] T026 [US4] Atualizar `CheckoutModal.tsx` em `src/components/cliente/CheckoutModal.tsx`: quando tipo Mesa, exibir MesaSelector + campos Nome/Contato/Observações (ocultar endereço/pagamento)
- [ ] T027 [US4] Atualizar `useOrderForm.ts` (ou hook equivalente) em `src/hooks/useOrderForm.ts`: adicionar `tipoPedido === 'mesa'` com validação de mesaSelecionada obrigatória
- [ ] T028 [US4] Atualizar serviço de pedido `pedidoService.ts` em `src/services/pedidoService.ts`: enviar `modalidade: 'mesa'`, `mesaId`, `mesaIdentificador` no pedido
- [ ] T029 [US4] Atualizar `useWhatsAppMessage.ts` em `src/hooks/useWhatsAppMessage.ts`: para tipo Mesa, gerar mensagem com "Modalidade: Mesa [identificador]" (sem endereço/pagamento)

**Checkpoint**: Cliente consegue fazer pedido tipo Mesa com seleção de mesa.

---

## Phase 7: User Story 5 - Admin Gerencia Pedidos Mesa (Priority: P1)

**Goal**: Admin visualiza pedidos Mesa com status, pode Receber (→ Em Preparo), Finalizar (→ Finalizado), Cancelar (→ Cancelado) com motivo, e notificar cliente via WhatsApp.

**Independent Test**: Criar pedido Mesa mock, verificar botão Receber, clicar Receber → status Em Preparo + botão Cliente, clicar Cliente → WhatsApp, clicar Finalizar → status Finalizado.

### Implementation for User Story 5

- [ ] T030 [P] [US5] Atualizar `AdminOrderCard.tsx` em `src/components/admin/AdminOrderCard.tsx`: exibir badge "Mesa [identificador]" para modalidade Mesa, adicionar flag "Em Preparo" (badge azul) abaixo de "Aguardando"
- [ ] T031 [P] [US5] Atualizar `AdminOrderModal.tsx` em `src/components/admin/AdminOrderModal.tsx`: adicionar lógica de botões para pedidos Mesa (Receber/Finalizar/Cancelar/Cliente) conforme tabela de estados em contracts/componentes-ui.md
- [ ] T032 [P] [US5] Atualizar `AdminOrderActions.tsx` ou lógica inline: implementar transições de status Mesa (`aguardando → em_preparo`, `em_preparo → finalizado`)
- [ ] T033 [US5] Criar template WhatsApp para Mesa "Cliente" em `src/hooks/useWhatsAppTemplate.ts`: mensagem formatada com confirmação de recebimento, itens, mesa e total
- [ ] T034 [P] [US5] Reutilizar `CancelOrderModal.tsx` em `src/components/admin/CancelOrderModal.tsx` para pedidos Mesa (já implementado para Delivery, motivo obrigatório)
- [ ] T035 [US5] Criar hook `useAdminPedidosMesa.ts` em `src/hooks/useAdminPedidosMesa.ts` para gerenciar pedidos Mesa (mock inicial)
- [ ] T036 [US5] Adicionar estado `em_preparo` no mapeamento de cores e labels em `src/utils/formatadores.ts`

**Checkpoint**: Admin consegue gerenciar fluxo completo de pedidos Mesa.

---

## Phase 8: User Story 6 - Filtro de Status (Priority: P2)

**Goal**: Admin pode filtrar pedidos por status (Todos, Aguardando, Em Preparo, Saiu para Entrega, Finalizado).

**Independent Test**: Acessar `/admin/pedidos` com múltiplos pedidos, selecionar filtro "Aguardando", verificar apenas pedidos nesse status.

### Implementation for User Story 6

- [ ] T037 [P] [US6] Criar componente `StatusFilter.tsx` em `src/components/admin/StatusFilter.tsx` com opções: Todos, Aguardando, Em Preparo, Saiu para Entrega, Finalizado
- [ ] T038 [US6] Atualizar `AdminPedidosPage.tsx` em `src/pages/AdminPedidosPage.tsx`: adicionar `StatusFilter` no topo, filtrar lista de pedidos por status selecionado
- [ ] T039 [US6] Adicionar estado "Nenhum pedido encontrado" quando filtro retornar zero resultados

**Checkpoint**: Admin consegue filtrar pedidos por status.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Remoção completa de referências obsoletas de "Retirada", limpeza de código, e ajustes finais.

- [ ] T040 [P] Remover referências a `'retirada'` e `'pronto_para_retirada'`/`'retirado'` em `AdminPedidoCard.tsx` em `src/components/admin/AdminPedidoCard.tsx`
- [ ] T041 [P] Remover lógica de retirada em `AdminPedidoModal.tsx` em `src/components/admin/AdminPedidoModal.tsx` (botões "Pronto para retirada", "Confirmar retirada", transições para `'retirado'`)
- [ ] T042 [P] Remover `gerarMensagemRetirada` e referências a retirada em `src/hooks/adminWhatsApp.ts`
- [ ] T043 [P] Remover campo "Endereco de retirada" de `EstabelecimentoForm.tsx` em `src/components/admin/EstabelecimentoForm.tsx`
- [ ] T044 [P] Remover lógica `if (tipo === 'retirada')` em `HomePage.tsx` (limpeza condicional de delivery fields)
- [ ] T045 [P] Remover referências a `pronto_para_retirada` e `retirado` em `src/services/pedidoService.ts`
- [ ] T046 [P] Atualizar `OrderHistoryItem.tsx` em `src/components/cliente/OrderHistoryItem.tsx`: remover cor/status de `pronto_para_retirada`
- [ ] T047 Verificar e remover qualquer outra referência a 'retirada' em todo o código (grep: `retirada`, `retirado`, `Retirada`, `pronto_para_retirada`)
- [ ] T048 [P] Verificar contraste WCAG 2.1 AA e `aria-*` attributes em todos os novos componentes
- [ ] T049 Rodar `npm run build` e `npm run lint` — corrigir todos os erros

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — already complete
- **Foundational (Phase 2)**: Blocks ALL user stories
- **US1 (Phase 3)**: Depends on Phase 2
- **US2 (Phase 4)**: Depends on Phase 2
- **US3 (Phase 5)**: Depends on Phase 2
- **US4 (Phase 6)**: Depends on Phase 2 + US3 (mesas precisam existir para seleção)
- **US5 (Phase 7)**: Depends on Phase 2 + US4 (pedidos Mesa precisam ser criados para gerenciamento)
- **US6 (Phase 8)**: Depends on Phase 2 + US5 (novos status precisam estar funcionando)
- **Polish (Phase 9)**: Depends on all user stories (remover retirada de componentes já modificados)

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2 — no dependency on other stories
- **US2 (P1)**: Can start after Phase 2 — no dependency on other stories
- **US3 (P1)**: Can start after Phase 2 — no dependency on other stories
- **US4 (P1)**: Depends on US3 for mesas cadastradas
- **US5 (P1)**: Depends on US4 for Mesa orders to manage
- **US6 (P2)**: Depends on US5 for Mesa order flow to function

### Parallel Opportunities

- T005, T006, T007 (Phase 2): Can run in parallel
- T008, T009, T010, T011 (US1): T008/T010/T011 can be parallel, T012 depends on routes
- T013, T014, T015 (US2): T013 can be parallel with T014/T015
- T018, T019, T020, T021, T022 (US3): T018/T019/T020/T021/T022 can all be parallel, T023 depends on routes
- T024, T025 (US4): Can be parallel
- T030, T031, T032, T033, T034 (US5): T030/T031/T032 can be parallel
- T037 (US6): Independent
- T040–T046 (Polish): All can be parallel

### Recommended Execution Order

```
Phase 2 (Foundational) → [US1 + US2 + US3 in parallel] → US4 → US5 → US6 → Polish
```

### Parallel Example: User Story 3

```bash
# All components for MesaList can be created together:
Task: "Create MesaList.tsx in src/components/admin/MesaList.tsx"
Task: "Create MesaForm.tsx in src/components/admin/MesaForm.tsx"
Task: "Create MesaDeleteConfirm.tsx in src/components/admin/MesaDeleteConfirm.tsx"
Task: "Create AdminMesasPage.tsx in src/pages/AdminMesasPage.tsx"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2 + 3)

1. Complete Phase 2: Foundational (type changes + mocks)
2. Complete US1: Perfil do Cliente
3. Complete US2: Logout
4. Complete US3: Admin CRUD Mesas
5. **STOP and VALIDATE**: Test all three independently
6. Deploy/demo if ready

### Incremental Delivery

1. Phase 2 → Foundation ready
2. US1 + US2 + US3 → Perfil + Logout + Mesas (MVP!)
3. US4 → Cliente pode fazer pedido Mesa
4. US5 → Admin gerencia pedidos Mesa
5. US6 → Filtro de status
6. Polish → Remoção completa de Retirada, verificação acessibilidade

### Parallel Team Strategy

With multiple developers:

1. Team completes Phase 2 together
2. Once Phase 2 is done:
   - Developer A: US1 (Perfil) + US2 (Logout) + US6 (Filtro) — client-side
   - Developer B: US3 (Admin Mesas) — admin-side
3. Developer A then: US4 (Pedido Mesa) — client-side checkout
4. Developer B then: US5 (Admin pedidos Mesa) — admin-side order flow
5. Both: Polish phase (remove retirada references)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Verify `npm run build` and `npm run lint` pass before moving to next phase
- Accessibility (Constitution III) must be verified in all new components
