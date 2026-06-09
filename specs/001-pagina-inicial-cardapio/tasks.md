# Tasks: Página Inicial do Cardápio

**Input**: Design documents from `/specs/001-pagina-inicial-cardapio/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/, quickstart.md

**Tests**: Testes opcionais incluídos apenas para hooks de lógica (Zustand, scroll spy). Componentes visuais são validados via quickstart.md.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `frontend/src/`, `backend/src/`
- This project uses a single frontend SPA structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create Vite + React + TypeScript project in root directory
- [ ] T002 [P] Install and configure Tailwind CSS in `tailwind.config.js` and `src/index.css`
- [ ] T003 [P] Configure Google Fonts (Inter + Sora) in `src/styles/fonts.css`
- [ ] T004 [P] Configure React Router DOM with routes `/` in `src/App.tsx`
- [ ] T005 [P] Install Zustand dependency
- [ ] T006 [P] Configure `tsconfig.json` with strict mode and path aliases (`@/components`, `@/store`, etc.)
- [ ] T007 [P] Install and configure Vitest + React Testing Library for testing

**Checkpoint**: Build succeeds (`npm run build`) and dev server starts (`npm run dev`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T008 [P] Create TypeScript types in `src/types/index.ts` (Estabelecimento, Categoria, ItemCardapio, ItemCarrinho)
- [ ] T009 [P] Create mock data files `src/data/store.json` and `src/data/menu.json` with sample data
- [ ] T010 [P] Create theme CSS variables in `src/styles/theme.css` (primary, secondary, background, sidebar-bg)
- [ ] T011 Create Zustand cart store in `src/store/cartStore.ts` with add/remove/clear and localStorage persistence
- [ ] T012 [P] Create `useLocalStorage` hook in `src/hooks/useLocalStorage.ts`
- [ ] T013 [P] Create `useScrollSpy` hook in `src/hooks/useScrollSpy.ts` (IntersectionObserver-based)
- [ ] T014 [P] Create `useStoreData` hook in `src/hooks/useStoreData.ts` to load mock JSON data
- [ ] T015 Create layout wrapper in `src/components/Layout.tsx` for responsive max-width and mobile-first padding

**Checkpoint**: Foundation ready — types, data, store, hooks, and layout verified

---

## Phase 3: User Story 1 - Visualizar Header e Informações do Estabelecimento (Priority: P1) 🎯 MVP

**Goal**: Header com imagem de perfil, título, subtítulo e modal de informações de funcionamento

**Independent Test**: Abrir a página e verificar que o header exibe todos os elementos e o modal abre/fecha corretamente

### Implementation for User Story 1

- [ ] T016 [P] [US1] Create `Header` component in `src/components/Header.tsx` (imagem de perfil com `alt`, título, subtítulo, área de info)
- [ ] T017 [P] [US1] Create `StoreInfoModal` component in `src/components/StoreInfoModal.tsx` (overlay com `role="dialog"`, `aria-modal="true"`, botão fechar com `aria-label`)
- [ ] T018 [US1] Integrate `Header` and `StoreInfoModal` into `src/pages/HomePage.tsx` with state toggle

**Checkpoint**: User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Navegar por Categorias e Visualizar Itens (Priority: P1)

**Goal**: Tags de categorias sticky com scroll suave, listagem de itens por categoria, skeleton loaders

**Independent Test**: Clicar em tag rola até seção; scroll manual destaca tag ativa; categorias vazias ocultadas

### Implementation for User Story 2

- [ ] T019 [P] [US2] Create `CategoryTags` component in `src/components/CategoryTags.tsx` (sticky bar, pills, active state, `role="tablist"`, `aria-selected`)
- [ ] T020 [P] [US2] Create `ItemCard` component in `src/components/ItemCard.tsx` (imagem com `alt`, nome, descrição, preço, controles com `aria-label`)
- [ ] T021 [P] [US2] Create `CategorySection` component in `src/components/CategorySection.tsx` (título + lista de ItemCards)
- [ ] T022 [P] [US2] Create `SkeletonLoader` component in `src/components/SkeletonLoader.tsx` (placeholder para cards e header)
- [ ] T023 [US2] Integrate `CategoryTags`, `CategorySection`, and `SkeletonLoader` into `src/pages/HomePage.tsx`
- [ ] T024 [US2] Wire scroll spy logic in `HomePage` to update active category on manual scroll

**Checkpoint**: User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Adicionar e Remover Itens do Carrinho (Priority: P1)

**Goal**: Controles de quantidade (+/-) em cada item e carrinho flutuante com contador

**Independent Test**: Adicionar/remover itens atualiza o contador do carrinho; ícone aparece/oculta conforme quantidade

### Implementation for User Story 3

- [ ] T025 [P] [US3] Create `FloatingCart` component in `src/components/FloatingCart.tsx` (fixed icon + badge, `aria-label` no botão)
- [ ] T026 [US3] Wire `ItemCard` controls (+/-) to `cartStore` actions in `src/components/ItemCard.tsx`
- [ ] T027 [US3] Integrate `FloatingCart` into `src/pages/HomePage.tsx` with visibility logic (quantidade > 0)

**Checkpoint**: User Stories 1, 2, AND 3 should all work independently

---

## Phase 6: User Story 4 - Acessar Menu Lateral (Priority: P2)

**Goal**: Menu lateral deslizante da esquerda com ícone hambúrguer e opção "Início / Cardápio"

**Independent Test**: Ícone hambúrguer abre menu; clique fora/fechar recolhe; apenas uma opção visível

### Implementation for User Story 4

- [ ] T028 [P] [US4] Create `Sidebar` component in `src/components/Sidebar.tsx` (overlay, slide panel, menu items, `role="navigation"`, `aria-label`)
- [ ] T029 [US4] Integrate `Sidebar` toggle into `src/components/Header.tsx` (hamburger icon)
- [ ] T030 [US4] Wire close behavior (backdrop click, close button) in `src/components/Sidebar.tsx`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T031 [P] Responsive design audit: verify breakpoints (340px, 640px, 1024px) in `src/styles/theme.css` and components
- [ ] T032 [P] Accessibility audit: verify `alt` on images, `aria-label` on buttons, `aria-selected` on category tags, `role="dialog"` on modal, `role="navigation"` on sidebar, contrast 4.5:1
- [ ] T033 [P] Performance optimization: lazy load item images with `loading="lazy"` in `src/components/ItemCard.tsx`
- [ ] T034 [P] Polish animations: ensure transitions ≤ 300ms (menu, modal, cart) in component styles
- [ ] T035 [P] Test `useScrollSpy` hook in `src/hooks/__tests__/useScrollSpy.test.ts`
- [ ] T036 [P] Test `cartStore` logic in `src/store/__tests__/cartStore.test.ts`
- [ ] T037 Run quickstart.md validation scenarios and fix any issues
- [ ] T038 Review code for hardcoded secrets, `*` imports, leftover debug statements; ensure docstrings in pt-BR
- [ ] T039 Update `AGENTS.md` references if needed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) — Integrates with US1 header but independently testable
- **User Story 3 (P1)**: Can start after Foundational (Phase 2) — Depends on ItemCard from US2 but independently testable via cart logic
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) — Integrates with US1 header but independently testable

### Within Each User Story

- Core components before integration
- Components within a story marked [P] can run in parallel
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Components within each user story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all component implementations for User Story 1 together:
Task: "Create Header component in src/components/Header.tsx"
Task: "Create StoreInfoModal component in src/components/StoreInfoModal.tsx"

# Then integrate:
Task: "Integrate Header and StoreInfoModal into src/pages/HomePage.tsx"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (Header)
4. Complete Phase 4: User Story 2 (Categorias + Itens)
5. **STOP and VALIDATE**: Test header, categories, and items independently
6. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP parcial)
3. Add User Story 2 → Test independently → Deploy/Demo (MVP completo)
4. Add User Story 3 → Test independently → Deploy/Demo (Carrinho funcional)
5. Add User Story 4 → Test independently → Deploy/Demo (Menu lateral)
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Header)
   - Developer B: User Story 2 (Categorias + Itens)
   - Developer C: User Story 3 (Carrinho) — pode precisar de ItemCard pronto
   - Developer D: User Story 4 (Menu lateral)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All code, comments, and docstrings must be in Brazilian Portuguese (Constitution Principle IV)
- No `*` imports allowed (Constitution Principle IV)
- Minimum accessibility: `alt` on images, `aria-label` on buttons, `role` on landmarks, WCAG 2.1 AA contrast (Constitution Principle III) — aplicado em cada componente desde a criação, não apenas no Polish
