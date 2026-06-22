# Tasks: Usuário, Histórico de Pedidos e Perfil de Produtos

**Input**: Design documents from `specs/006-usuario-historico-pedidos/`

**Prerequisites**: plan.md, spec.md, data-model.md, contracts/ui-contract.md, contracts/service-contract.md, research.md

**Tests**: Not explicitly requested. No test tasks included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Configuração mínima do projeto (já inicializado) — apenas ajustes necessários para Firebase Auth

- [x] T001 [P] Configurar Firebase Auth (phone) em `src/services/firebase.ts` — adicionar `getAuth` e exportar `auth`
- [x] T002 [P] Adicionar variáveis de ambiente para reCAPTCHA no `.env` (se necessário) e documentar

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tipos, stores e serviços compartilhados que TODAS as user stories dependem

**⚠️ CRITICAL**: Nenhuma user story pode começar até esta fase estar completa

- [x] T003 [P] Adicionar tipos `Usuario`, `Endereco`, `Pedido`, `ItemPedido`, `StatusPedido` em `src/types/index.ts`
- [x] T004 [P] Implementar `userStore.ts` em `src/store/userStore.ts` (Zustand + persist localStorage `diskfood-user`)
- [x] T005 [P] Implementar `usuarioService.ts` em `src/services/usuarioService.ts` (enviarOTP, confirmarOTP, criarOuAtualizarPerfil, buscarPerfil, atualizarEndereco)
- [x] T006 [P] Implementar `pedidoService.ts` em `src/services/pedidoService.ts` (criar, listarPorUsuario, buscarUltimoPedido, buscarPorId)
- [x] T007 [P] Adicionar utilitários de validação e máscara de celular em `src/utils/validators.ts` e `src/utils/formatters.ts`
- [x] T008 Modificar `cartStore.ts` em `src/store/cartStore.ts` para suportar merge de itens ao adicionar pedido repetido

**Checkpoint**: Foundation ready — user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Cadastro Rápido na Tela Inicial (Priority: P1) 🎯 MVP

**Goal**: Modal de cadastro automático na tela inicial com fluxo OTP para usuários não logados

**Independent Test**: Limpar localStorage, recarregar a página → modal aparece → preencher nome/celular → receber OTP → confirmar → modal fecha → usuário logado

### Implementation for User Story 1

- [x] T009 [US1] Criar componente `LoginModal.tsx` em `src/components/LoginModal.tsx` (overlay, formulário nome/celular, validação, botão Continuar)
- [x] T010 [US1] Criar componente `OTPVerification.tsx` em `src/components/OTPVerification.tsx` (6 inputs de dígitos, botão Confirmar, link Reenviar com countdown, botão Voltar)
- [x] T011 [US1] Modificar `HomePage.tsx` em `src/pages/HomePage.tsx` para exibir `LoginModal` automaticamente quando usuário não estiver logado
- [x] T012 [US1] Criar hook `useAuth.ts` em `src/hooks/useAuth.ts` (gerencia estado de autenticação, inicialização do store a partir do localStorage, sincronia com Firestore)

**Checkpoint**: User Story 1 deve estar funcional e testável independentemente

---

## Phase 4: User Story 2 - Cadastro pelo Carrinho (Priority: P1)

**Goal**: Permitir cadastro do usuário no momento da finalização do pedido, caso não tenha passado pelo modal inicial

**Independent Test**: Fechar modal inicial → adicionar itens ao carrinho → preencher formulário de carrinho com nome/telefone → finalizar pedido → perfil criado → recarregar → modal não aparece

### Implementation for User Story 2

- [x] T013 [US2] Modificar `CustomerInfo.tsx` em `src/components/CustomerInfo.tsx` para salvar perfil do usuário ao submeter caso não logado
- [x] T014 [US2] Modificar `DeliveryForm.tsx` em `src/components/DeliveryForm.tsx` para salvar perfil e endereço ao submeter caso não logado
- [x] T015 [US2] Modificar `PickupForm.tsx` em `src/components/PickupForm.tsx` para salvar perfil ao submeter caso não logado
- [x] T016 [US2] Integrar `usuarioService.criarOuAtualizarPerfil` no fluxo de finalização de pedido em `src/components/OrderModal.tsx` (ou componente equivalente que dispara o envio do pedido)

**Checkpoint**: User Stories 1 e 2 devem funcionar independentemente

---

## Phase 5: User Story 3 - Preenchimento Automático de Dados (Priority: P2)

**Goal**: Preencher automaticamente nome, telefone e endereço nos formulários de pedido para usuários logados

**Independent Test**: Fazer login → realizar um pedido delivery com endereço → iniciar novo pedido delivery → campos preenchidos automaticamente → alterar endereço → finalizar → iniciar novo pedido → novo endereço aparece

### Implementation for User Story 5

- [x] T017 [US3] Modificar `DeliveryForm.tsx` em `src/components/DeliveryForm.tsx` para preencher nome, telefone e endereço automaticamente do `userStore` ao montar
- [x] T018 [US3] Modificar `PickupForm.tsx` em `src/components/PickupForm.tsx` para preencher nome e telefone automaticamente do `userStore` ao montar
- [x] T019 [US3] Modificar `CustomerInfo.tsx` em `src/components/CustomerInfo.tsx` para preencher nome e telefone automaticamente do `userStore`
- [x] T020 [US3] Implementar salvamento automático do endereço no perfil do usuário ao finalizar pedido delivery em `src/services/pedidoService.ts` ou hook correspondente

**Checkpoint**: User Story 3 deve funcionar independentemente

---

## Phase 6: User Story 4 - Histórico de Pedidos (Priority: P2)

**Goal**: Tela de histórico de pedidos com último pedido destacado, lista paginada e proteção por login

**Independent Test**: Realizar 6+ pedidos logado → acessar "Pedidos" no menu → último pedido em destaque → lista com 5 itens → paginação funciona → estado vazio funciona para novo usuário

### Implementation for User Story 4

- [x] T021 [US4] Modificar `Sidebar.tsx` em `src/components/Sidebar.tsx` para adicionar link "Pedidos" e proteger com modal de login
- [x] T022 [US4] Adicionar rota `/pedidos` em `src/App.tsx`
- [x] T023 [US4] Criar componente `EmptyOrderState.tsx` em `src/components/EmptyOrderState.tsx` (ilustração, título, subtítulo, CTA)
- [x] T024 [US4] Criar componente `OrderHistoryItem.tsx` em `src/components/OrderHistoryItem.tsx` (card resumido: data, status colorido, descrição, botões Repetir/Ver detalhes)
- [x] T025 [US4] Criar componente `OrderHistory.tsx` em `src/components/OrderHistory.tsx` (página completa: último pedido destacado, lista vertical, paginação, estado vazio)
- [x] T026 [US4] Criar hook `usePedidos.ts` em `src/hooks/usePedidos.ts` (busca último pedido, lista paginada, loading, error)

**Checkpoint**: User Story 4 deve funcionar independentemente

---

## Phase 7: User Story 5 - Detalhes do Pedido (Priority: P3)

**Goal**: Tela de detalhes do pedido com itens, resumo financeiro, forma de pagamento, endereço e repetição de pedido

**Independent Test**: Acessar histórico → clicar em um pedido → ver detalhes (itens com foto/título/valor, resumo, pagamento, endereço) → clicar "Adicionar ao carrinho" → itens somados ao carrinho atual

### Implementation for User Story 5

- [x] T027 [US5] Adicionar rota `/pedidos/:id` em `src/App.tsx`
- [x] T028 [US5] Criar componente `OrderDetailItem.tsx` em `src/components/OrderDetailItem.tsx` (imagem 48x48 à esquerda, título e valor à direita)
- [x] T029 [US5] Criar componente `OrderDetail.tsx` em `src/components/OrderDetail.tsx` (lista de itens, resumo financeiro, informações de pagamento/endereço, botão fixo "Adicionar ao carrinho")
- [x] T030 [US5] Implementar lógica de merge no `cartStore.ts` em `src/store/cartStore.ts` para somar quantidades de produtos duplicados ao adicionar pedido repetido
- [x] T031 [US5] Implementar filtro de produtos indisponíveis ao repetir pedido em `src/components/OrderDetail.tsx` ou hook (notificar usuário sobre itens removidos do cardápio)

**Checkpoint**: Todas as user stories devem estar funcionando

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Ajustes finais que afetam múltiplas user stories

- [x] T032 [P] Revisar acessibilidade: `alt` em imagens de produtos no histórico, `aria-required` em campos de cadastro, `role="alert"` em erros de OTP, contraste WCAG AA
- [x] T033 [P] Revisar design: garantir consistência visual com tokens CSS existentes (`theme.css`) e componentes reutilizáveis (`LoadingState`, `EmptyState`)
- [x] T034 [P] Adicionar índice composto Firestore (`pedidos`: `usuarioId` asc + `createdAt` desc) e documentar no `data-model.md`
- [x] T035 Validar cenários do `quickstart.md` end-to-end

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — pode iniciar imediatamente
- **Foundational (Phase 2)**: Depende do Setup — BLOQUEIA todas as user stories
- **User Stories (Phase 3+)**: Todas dependem da Foundational (Phase 2)
  - User stories podem prosseguir em paralelo (se houver capacidade)
  - Ou sequencialmente em ordem de prioridade (P1 → P2 → P3)
- **Polish (Final Phase)**: Depende de todas as user stories desejadas estarem completas

### User Story Dependencies

- **User Story 1 (P1)**: Pode iniciar após Foundational — sem dependências de outras stories
- **User Story 2 (P1)**: Pode iniciar após Foundational — depende logicamente do mecanismo de login do US1, mas pode ser implementada em paralelo
- **User Story 3 (P2)**: Pode iniciar após Foundational — depende do perfil de usuário criado em US1/US2
- **User Story 4 (P2)**: Pode iniciar após Foundational — depende do serviço de pedidos criado em US2/US3
- **User Story 5 (P3)**: Pode iniciar após Foundational — depende da lista de histórico do US4

### Within Each User Story

- Models/types antes de services
- Services antes de components
- Components antes de pages/routes
- Story completa antes de mover para próxima prioridade

### Parallel Opportunities

- Todos os tipos, stores e services da Phase 2 podem ser desenvolvidos em paralelo
- Uma vez que a Foundational esteja completa:
  - US1 e US2 podem ser trabalhadas em paralelo
  - US3, US4 e US5 podem ser trabalhadas em paralelo (embora dependam lógicamente das anteriores)
- Tasks marcadas com [P] dentro de cada fase podem ser executadas em paralelo

---

## Parallel Example: User Story 1

```bash
# Todos os componentes da US1 podem ser desenvolvidos juntos:
Task: "Criar LoginModal.tsx em src/components/LoginModal.tsx"
Task: "Criar OTPVerification.tsx em src/components/OTPVerification.tsx"
Task: "Criar useAuth.ts em src/hooks/useAuth.ts"

# Depois integrar na HomePage:
Task: "Modificar HomePage.tsx para exibir LoginModal automaticamente"
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — bloqueia todas as stories)
3. Complete Phase 3: User Story 1 (cadastro via modal + OTP)
4. Complete Phase 4: User Story 2 (cadastro pelo carrinho)
5. **STOP and VALIDATE**: Testar cadastro independentemente
6. Deploy/demo se pronto

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1 → Testar independentemente → Deploy/Demo (MVP de cadastro!)
3. US2 → Testar independentemente → Deploy/Demo
4. US3 → Testar independentemente → Deploy/Demo
5. US4 → Testar independentemente → Deploy/Demo
6. US5 → Testar independentemente → Deploy/Demo
7. Cada story adiciona valor sem quebrar stories anteriores

### Parallel Team Strategy

Com múltiplos desenvolvedores:

1. Time completa Setup + Foundational juntos
2. Uma vez Foundacional pronta:
   - Dev A: User Story 1 (cadastro modal + OTP)
   - Dev B: User Story 2 (cadastro carrinho)
   - Dev C: User Story 3 (preenchimento automático)
3. Em seguida:
   - Dev A: User Story 4 (histórico de pedidos)
   - Dev B: User Story 5 (detalhes do pedido)
4. Stories completam e integram independentemente

---

## Notes

- [P] tasks = arquivos diferentes, sem dependências
- [Story] label mapeia task para user story específica para rastreabilidade
- Cada user story deve ser completável e testável independentemente
- Commit após cada task ou grupo lógico
- Pare em qualquer checkpoint para validar a story independentemente
- Evite: tasks vagas, conflitos de mesmo arquivo, dependências cross-story que quebram independência
- O usuário solicitou manter "design moderno e elegante" — reutilizar tokens CSS e componentes visuais existentes sempre que possível
