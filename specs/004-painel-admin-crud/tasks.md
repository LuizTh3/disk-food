# Tasks: Painel Administrativo (CRUD)

**Input**: Design documents from `specs/004-painel-admin-crud/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/service-contracts.md, research.md

**Tests**: Not explicitly requested. Test tasks omitted.

**Organization**: Tasks grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Firebase configuration and shared type definitions

**⚠️ CRITICAL**: All tasks in this phase can run in parallel; no user story work can begin until this phase is complete.

- [x] T001 [P] Configurar Firebase e inicializar Firestore em `src/services/firebase.ts`
- [x] T002 [P] Expandir tipos em `src/types/index.ts` (Estabelecimento, Produto, Variacao, UnidadeMedida)

**Checkpoint**: Firebase ready, all domain types defined.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Services, UI utilities, and shared components required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T003 [P] Criar utilitários de validação em `src/utils/validators.ts` (nome, ordem, preço, WhatsApp, imagem)
- [x] T004 [P] Criar utilitários de formatação em `src/utils/formatters.ts` (preço, tamanho, faixa de preço)
- [x] T005 [P] Criar serviço de upload Cloudinary em `src/services/cloudinaryService.ts` (validação de tipo/tamanho, upload unsigned)
- [x] T006 [P] Criar componentes de estado de UI reutilizáveis em `src/components/admin/EmptyState.tsx`, `LoadingState.tsx`, `ErrorState.tsx`
- [x] T007 [P] Criar componente de upload de imagem com preview em `src/components/admin/ImageUploader.tsx` (integra com `cloudinaryService.ts`)

**Checkpoint**: Foundation ready — all services, utilities, and shared UI components are available for user story implementation.

---

## Phase 3: User Story 1 — Administrador edita dados do estabelecimento (Priority: P1) 🎯 MVP

**Goal**: Implementar a seção "Estabelecimento" com formulário de edição, persistência no Firestore, upload de imagem e preview.

**Independent Test**: Preencher todos os campos do formulário, salvar, e verificar que os dados aparecem corretamente na tela pública do cardápio (`/`).

### Implementation for User Story 1

- [x] T008 [P] [US1] Criar serviço de estabelecimento em `src/services/estabelecimentoService.ts` (get, update, subscribe)
- [x] T009 [P] [US1] Criar componente AdminSidebar em `src/components/admin/AdminSidebar.tsx` (navegação com links: Estabelecimento, Categorias, Produtos)
- [x] T010 [US1] Criar hook `useEstabelecimento` em `src/hooks/admin/useEstabelecimento.ts` (integra com `estabelecimentoService.ts`)
- [x] T011 [US1] Criar página AdminPage em `src/pages/AdminPage.tsx` (layout com sidebar + área de conteúdo, responsivo)
- [x] T012 [US1] Criar formulário EstabelecimentoForm em `src/components/admin/EstabelecimentoForm.tsx` (campos: nome, subcategorias, horário, endereço, WhatsApp, imagem + preview)
- [x] T013 [US1] Adicionar rota `/admin` em `src/App.tsx` (renderiza AdminPage; rota pública sem autenticação)

**Checkpoint**: Admin acessível em `/admin`. Estabelecimento pode ser editado e salvo. Dados refletidos no cardápio público.

---

## Phase 4: User Story 2 — Administrador gerencia categorias (Priority: P1)

**Goal**: Implementar a seção "Categorias" com listagem ordenada, modal de criar/editar, exclusão com confirmação e validação de ordem única.

**Independent Test**: Criar categorias, verificar ordenação, tentar ordem duplicada (deve falhar), editar nome, excluir categoria e confirmar que produtos permanecem.

### Implementation for User Story 2

- [x] T014 [P] [US2] Criar serviço de categorias em `src/services/categoriaService.ts` (list, create, update, delete, subscribe, isOrderTaken)
- [x] T015 [US2] Criar hook `useCategorias` em `src/hooks/admin/useCategorias.ts` (integra com `categoriaService.ts`)
- [x] T016 [P] [US2] Criar modal CategoriaModal em `src/components/admin/CategoriaModal.tsx` (form: nome + ordem, validação de unicidade)
- [x] T017 [US2] Criar componente CategoriaList em `src/components/admin/CategoriaList.tsx` (listagem ordenada, botões editar/excluir, empty state)
- [x] T018 [US2] Integrar CategoriaList e CategoriaModal na rota de categorias em `src/pages/AdminPage.tsx`

**Checkpoint**: Categorias CRUD completo funcional independentemente. Produtos ainda não precisam existir.

---

## Phase 5: User Story 3 — Administrador gerencia produtos (Priority: P1)

**Goal**: Implementar a seção "Produtos" com listagem agrupada por categoria, página dedicada de criar/editar, suporte a preço único e variações de tamanho, upload de imagem e status ativo/inativo.

**Independent Test**: Criar produtos com e sem variações, verificar agrupamento por categoria, marcar produto como inativo e confirmar que não aparece no cardápio público.

### Implementation for User Story 3

- [x] T019 [P] [US3] Criar serviço de produtos em `src/services/produtoService.ts` (list, create, update, delete, subscribe)
- [x] T020 [US3] Criar hook `useProdutos` em `src/hooks/admin/useProdutos.ts` (integra com `produtoService.ts`)
- [x] T021 [US3] Criar página/formulário ProdutoForm em `src/components/admin/ProdutoForm.tsx` (form completo: nome, categoria, descrição, toggle variações, preço único ou lista de variações, imagem, ativo/inativo)
- [x] T022 [US3] Criar componente ProdutoList em `src/components/admin/ProdutoList.tsx` (listagem agrupada por categoria, miniatura, preço/faixa, status, botões editar/excluir)
- [x] T023 [US3] Integrar ProdutoList e ProdutoForm na rota de produtos em `src/pages/AdminPage.tsx`

**Checkpoint**: Produtos CRUD completo funcional. Produtos com variações exibem faixa de preço. Produtos inativos são ocultados no cardápio público.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Acessibilidade, responsividade, sincronização e atualização do cardápio público

- [x] T024 [P] Atualizar cardápio público `src/pages/HomePage.tsx` para consumir dados do Firestore (estabelecimento, categorias, produtos) em vez de mocks
- [x] T025 [P] Verificar acessibilidade nos componentes admin: `alt` em imagens, `aria-required` em campos obrigatórios, `role="alert"` em mensagens de erro, contraste WCAG AA
- [x] T026 [P] Testar responsividade mobile-first do painel admin: sidebar colapsa em drawer em telas < 768px
- [x] T027 [P] Adicionar `aria-describedby` em campos de erro e garantir que mensagens de erro não sejam exclusivamente por cor (usar ícone + texto)

**Checkpoint**: Painel admin completo, acessível, responsivo e integrado com o cardápio público via Firestore.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — can start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 completion — BLOCKS all user stories
- **Phase 3 (US1)**: Depends on Phase 2 completion
- **Phase 4 (US2)**: Depends on Phase 2 completion; can start in parallel with Phase 3 after Phase 2
- **Phase 5 (US3)**: Depends on Phase 2 completion; can start in parallel with Phase 3/4 after Phase 2; also depends on T015 (useCategorias) for category select
- **Phase 6 (Polish)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (Estabelecimento)**: Can start after Phase 2 — no dependencies on other stories
- **US2 (Categorias)**: Can start after Phase 2 — no dependencies on other stories
- **US3 (Produtos)**: Can start after Phase 2 — depends on US2 (categorias) for category select field; but can be developed in parallel with stub data

### Within Each User Story

- Service must be created before the hook that uses it
- Hook must be created before the component that uses it
- Components must be created before page integration
- Each story is independently testable upon completion

### Parallel Opportunities

- All Setup tasks (T001, T002) can run in parallel
- All Foundational tasks (T003–T007) can run in parallel
- After Phase 2 completes:
  - US1, US2, and US3 can be worked on in parallel by different developers
  - T008 and T009 (US1) are independent → parallel
  - T014 and T016 (US2) are independent → parallel
  - T019 and T021 (US3) require more careful sequencing due to form complexity
- All Polish tasks (T024–T027) can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch service and sidebar together (independent):
Task: "Criar serviço de estabelecimento em src/services/estabelecimentoService.ts"
Task: "Criar componente AdminSidebar em src/components/admin/AdminSidebar.tsx"

# Then hook and page:
Task: "Criar hook useEstabelecimento em src/hooks/admin/useEstabelecimento.ts"
Task: "Criar página AdminPage em src/pages/AdminPage.tsx"

# Then form and route:
Task: "Criar formulário EstabelecimentoForm em src/components/admin/EstabelecimentoForm.tsx"
Task: "Adicionar rota /admin em src/App.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Estabelecimento)
4. **STOP and VALIDATE**: Testar se dados do estabelecimento aparecem no cardápio público
5. Deploy/demo se pronto

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Testar → Deploy/Demo (MVP!)
3. Add User Story 2 → Testar → Deploy/Demo
4. Add User Story 3 → Testar → Deploy/Demo
5. Add Phase 6 (Polish) → Deploy final

### Parallel Team Strategy

With multiple developers:

1. Team completes Phase 1 + Phase 2 together
2. Once Phase 2 is done:
   - Developer A: User Story 1 (Estabelecimento)
   - Developer B: User Story 2 (Categorias)
   - Developer C: User Story 3 (Produtos) — may need to sync with Developer B for category data
3. All stories complete and integrate independently
4. Final polish: Team reviews acessibilidade e responsividade

---

## Notes

- [P] tasks = different files, no dependencies on other incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- No test tasks included (not explicitly requested)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All code, comments, and docstrings must be in Portuguese (per Constitution IV)
- No imports with `*` (per Constitution IV)
- No hardcoded credentials (per Constitution PR checklist)
