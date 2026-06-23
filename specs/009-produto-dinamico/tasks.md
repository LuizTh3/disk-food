# Tasks: Produto Dinâmico

**Input**: Design documents from `/specs/009-produto-dinamico/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Não solicitados na especificação.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Paths follow the plan.md project structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Extender tipos existentes para suportar produto dinâmico.

- [ ] T001 Adicionar tipos `Subcategoria`, `SubcategoriaItem`, `SelecaoDinamicaCarrinho` e estender `Produto` com campo `tipo` em `src/types/index.ts`
- [ ] T002 [P] Adicionar validações para produto dinâmico em `src/utils/validators.ts`: validar subcategorias, limites, itens e valores

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Dados mock e serviço que todas as stories do cliente consomem.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T003 Adicionar mock de produto dinâmico (com subcategorias gratuita, paga e dinâmica) em `src/data/mock.ts`
- [ ] T004 [P] Criar `dynamicProductService.ts` em `src/services/` com funções mock para listar/buscar produtos dinâmicos
- [ ] T005 [P] Criar hook `useProdutoDinamico` em `src/hooks/admin/useProdutoDinamico.ts` para gerenciar subcategorias/itens no formulário admin

**Checkpoint**: Foundation ready — dados mock disponíveis. US1 (admin) e US2 (cliente modal) podem começar em paralelo.

---

## Phase 3: User Story 1 — Administrador cria produto dinâmico (Priority: P1) 🎯 MVP

**Goal**: Admin acessa o formulário de produto e vê um seletor de 3 tipos (Simples / Variações / Dinâmico). Ao selecionar "Dinâmico", campos de subcategoria e itens aparecem.

**Independent Test**: Criar produto dinâmico com 2 subcategorias, verificar se persiste e aparece na lista.

### Implementation for User Story 1

- [ ] T006 [P] [US1] Modificar `ProdutoForm` em `src/components/admin/ProdutoForm.tsx`: substituir checkbox `temVariacoes` por seletor de 3 opções (Simples / Com Variações / Dinâmico); condicionar exibição de campos ao tipo selecionado
- [ ] T007 [P] [US1] Criar componente `SubcategoriaForm` em `src/components/admin/SubcategoriaForm.tsx`: formulário para título, modo (select: gratuito/pago/dinâmico), limite (number input), botão adicionar e remover subcategorias
- [ ] T008 [P] [US1] Criar componente `SubcategoriaItemForm` em `src/components/admin/SubcategoriaItemForm.tsx`: formulário para nome, valor (number, 0 = grátis), botão adicionar e remover itens, mover para cima/baixo
- [ ] T009 [US1] Integrar `SubcategoriaForm` e `SubcategoriaItemForm` no `ProdutoForm.tsx` quando tipo = "dinâmico"; conectar validações e estado no hook `useProdutoDinamico`
- [ ] T010 [US1] Modificar `ProdutoList` em `src/components/admin/ProdutoList.tsx` para exibir badge "Dinâmico" ao lado do nome de produtos com `tipo === 'dinamico'`
- [ ] T011 [US1] Atualizar `produtoService.ts` em `src/services/produtoService.ts` para lidar com o novo campo `tipo` e `subcategorias` no Firestore

**Checkpoint**: Admin consegue criar, editar e listar produtos dinâmicos.

---

## Phase 4: User Story 2 — Cliente seleciona produto dinâmico com subcategorias gratuitas (Priority: P1)

**Goal**: Cliente abre modal do produto dinâmico, vê subcategorias gratuitas com controles de quantidade que desabilitam ao atingir o limite.

**Independent Test**: Abrir modal de produto dinâmico mock com subcategoria gratuita (limite 2, 5 itens); selecionar 2 itens e confirmar que os demais ficam indisponíveis.

### Implementation for User Story 2

- [ ] T012 [P] [US2] Criar hook `useDynamicProductModal` em `src/hooks/useDynamicProductModal.ts`: lógica de seleção, contagem de quantidades, verificação de limites modo gratuito
- [ ] T013 [P] [US2] Criar componente `DynamicProductModal` em `src/components/cliente/DynamicProductModal.tsx`: modal mobile-first com subcategorias, itens com controles +/–, exibir/ocultar preço conforme modo, desabilitar ao atingir limite grátis
- [ ] T014 [US2] Abrir `DynamicProductModal` ao clicar em um produto com `tipo === 'dinamico'` no cardápio (modificar `ItemCard` ou componente de listagem existente em `src/components/`)
- [ ] T015 [US2] Adicionar estado vazio no modal: se produto não tiver subcategorias, exibir mensagem "Este produto não possui itens disponíveis"
- [ ] T016 [US2] Adicionar estado de subcategoria bloqueada (limite 0): itens visíveis, controles desabilitados

**Checkpoint**: Cliente vê o modal, seleciona itens gratuitos dentro do limite, e confirma seleção.

---

## Phase 5: User Story 5 — Carrinho exibe produto dinâmico como grupo pai-filho (Priority: P1)

**Goal**: Carrinho exibe produto dinâmico como item pai com itens filhos indentados abaixo, valor total = base + soma dos itens.

**Independent Test**: Adicionar produto dinâmico (R$ 5,00) + 2 itens grátis + 1 item pago (R$ 2,00) ao carrinho; verificar total R$ 7,00 com estrutura pai-filho.

### Implementation for User Story 5

- [ ] T017 [US5] Estender `ItemCarrinho` em `src/types/index.ts` com campos `grupoId`, `ehPaiDinamico`, `itensFilhos`
- [ ] T018 [P] [US5] Modificar `cartStore.ts` em `src/store/cartStore.ts`: adicionar `adicionarProdutoDinamico(selecoes)` que cria grupo pai + filhos, `removerGrupo(grupoId)`, calcular subtotal por grupo
- [ ] T019 [US5] Modificar `FloatingCart` (ou componente de lista do carrinho) em `src/components/` para exibir itens com estrutura pai-filho indentada e totais por grupo
- [ ] T020 [US5] Conectar `DynamicProductModal` ao `cartStore` no confirm: ao confirmar seleção no modal, chamar `adicionarProdutoDinamico` com as seleções
- [ ] T021 [US5] Integrar remoção do grupo: ao remover item pai do carrinho, remover todos os filhos do mesmo `grupoId`

**Checkpoint**: Carrinho exibe corretamente produto dinâmico com estrutura pai-filho e valores somados.

---

## Phase 6: User Story 3 — Cliente seleciona produto dinâmico com subcategorias pagas (Priority: P2)

**Goal**: Cliente vê preços ao lado dos itens em subcategoria paga, seleciona itens pagos sem aviso — apenas respeita o limite.

**Independent Test**: Criar subcategoria paga com limite 3 e 4 itens (R$ 1,00 cada); selecionar 3 itens e ver preço total no carrinho incluir R$ 3,00.

### Implementation for User Story 3

- [ ] T022 [US3] Incrementar `DynamicProductModal`: suportar modo `pago` — exibir valor em R$ ao lado de cada item, desabilitar controles ao atingir limite, sem aviso de cobrança
- [ ] T023 [US3] Garantir que `useDynamicProductModal` calcule corretamente `precoCobrado` para itens pagos (sempre = `item.valor`) e que o carrinho some corretamente

**Checkpoint**: Modal lida com modo Pago.

---

## Phase 7: User Story 4 — Cliente seleciona produto dinâmico com subcategorias dinâmicas (Priority: P2)

**Goal**: Cliente seleciona itens gratuitamente até o limite; ao tentar ultrapassar, aviso de cobrança com confirmação.

**Independent Test**: Subcategoria dinâmica com limite 2; selecionar 2 grátis, tentar 3º item, ver aviso "Você será cobrado", confirmar e ver item cobrado no carrinho.

### Implementation for User Story 4

- [ ] T024 [US4] Incrementar `useDynamicProductModal` com lógica do modo `dinamico`: rastrear quantas seleções estão dentro do limite gratuito vs. excedente
- [ ] T025 [US4] Incrementar `DynamicProductModal` com aviso de cobrança (`role="alert"`): ao clicar + além do limite, exibir componente de confirmação "Você será cobrado por este item. Deseja continuar?" com botões Sim/Não
- [ ] T026 [US4] Garantir que `precoCobrado` no modo dinâmico seja 0 para itens dentro do limite gratuito e `item.valor` para itens excedentes
- [ ] T027 [US4] Garantir que o carrinho some corretamente itens do modo dinâmico considerando a mescla de gratuitos e pagos

**Checkpoint**: Modal lida com modo Dinâmico com aviso.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Funcionalidades que cruzam múltiplas stories e refinamentos finais.

- [ ] T028 [P] [US1] Implementar reordenação de subcategorias e itens no formulário admin (controles mover para cima/abaixo em `SubcategoriaForm` e `SubcategoriaItemForm`)
- [ ] T029 [P] Implementar exibição de preço "A partir de R$ X" na lista do cardápio para produtos dinâmicos conforme FR-016 (modificar componente de listagem de itens)
- [ ] T030 [P] Adicionar suporte a produtos dinâmicos no `ItemCarrinho` da finalização do pedido (`ItemPedido`/`ItemPedidoFirestore`)
- [ ] T031 [P] Garantir acessibilidade: modais com `role="dialog"`, `aria-label`, avisos com `role="alert"`, inputs de quantidade com `aria-label`
- [ ] T032 [P] Verificar contraste WCAG 2.1 AA (4.5:1) em todos os novos componentes
- [ ] T033 Rodar `npx tsc --noEmit` para verificar types e corrigir erros
- [ ] T034 Rodar `npm run lint` e corrigir warnings
- [ ] T035 Rodar `npm run test` e garantir que testes existentes continuam passando

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — pode começar imediatamente
- **Foundational (Phase 2)**: Depende de Setup — BLOCKA todas as stories
- **US1 (Phase 3)**: Depende de Setup + Foundational — implementação admin
- **US2 (Phase 4)**: Depende de Setup + Foundational — pode começar em paralelo com US1
- **US5 (Phase 5)**: Depende de US2 (precisa do modal para gerar seleções)
- **US3 (Phase 6)**: Depende de US2 (incrementa o mesmo modal)
- **US4 (Phase 7)**: Depende de US2 + US3 (incrementa o modal)
- **Polish (Phase 8)**: Depende de todas as stories desejadas

### User Story Dependencies

- **US1 (P1)**: Sem dependências de outras stories
- **US2 (P1)**: Sem dependências de outras stories — pode começar paralelo a US1
- **US5 (P1)**: Depende de US2 para gerar seleções e adicionar ao carrinho
- **US3 (P2)**: Depende de US2 (mesmo modal, features incrementais)
- **US4 (P2)**: Depende de US2 + US3

### Parallel Opportunities

- T001 ↔ T002 (Setup — arquivos diferentes)
- T003 ↔ T004 ↔ T005 (Foundational — independentes)
- US1 (Phase 3) ↔ US2 (Phase 4) — podem rodar em paralelo
- T006 ↔ T007 ↔ T008 (US1 — SubcategoriaForm, SubcategoriaItemForm, ProdutoForm)
- T012 ↔ T013 (US2 — hook e componente)
- US3 (Phase 6) ↔ US5 (Phase 5) — arquivos diferentes
- T028 ↔ T029 ↔ T030 ↔ T031 ↔ T032 (Polish — todos independentes)

---

## Parallel Example: User Story 1

```bash
# Launch SubcategoriaForm, SubcategoriaItemForm, and ProdutoForm modification in parallel:
Task: "Criar SubcategoriaForm em src/components/admin/SubcategoriaForm.tsx"
Task: "Criar SubcategoriaItemForm em src/components/admin/SubcategoriaItemForm.tsx"
Task: "Modificar ProdutoForm em src/components/admin/ProdutoForm.tsx"
```

## Parallel Example: User Story 2

```bash
# Launch hook and modal component in parallel:
Task: "Criar useDynamicProductModal em src/hooks/useDynamicProductModal.ts"
Task: "Criar DynamicProductModal em src/components/cliente/DynamicProductModal.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2 + 5)

O MVP inclui as três histórias P1, que entregam o ciclo completo:
1. Admin cria produto dinâmico (US1)
2. Cliente seleciona itens gratuitos no modal (US2)
3. Carrinho exibe estrutura pai-filho (US5)

### Incremental Delivery

1. **Setup + Foundational** → Tipos e mocks prontos
2. **US1 (P1)** → Admin consegue configurar → Demo/Debug
3. **US2 (P1)** → Modal cliente com modo gratuito → Demo (MVP parcial)
4. **US5 (P1)** → Carrinho exibe pai-filho → **MVP completo!**
5. **US3 (P2)** → Modo pago → Entrega incremental
6. **US4 (P2)** → Modo dinâmico com aviso → Entrega incremental
7. **Polish** → Reordenação, acessibilidade, lint, testes

### Parallel Team Strategy

Com múltiplos desenvolvedores:
1. Setup + Foundational juntos (T001–T005)
2. Developer A: US1 (T006–T011)
3. Developer B: US2 (T012–T016)
4. Após US2: Developer B segue para US5 (T017–T021) ou US3 (T022–T023)
5. Developer A segue para US4 (T024–T027) quando US1 estiver completo

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
