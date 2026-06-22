# Tasks: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

**Feature**: `001-admin-auth-orders`  
**Branch**: `001-admin-auth-orders`  
**Plan**: [plan.md](plan.md)  
**Spec**: [spec.md](spec.md)

---

## Phase 1: Setup

**Goal**: Preparar ambiente e configurações iniciais.

- [ ] T001 Criar documento `config/sequencialPedidos` no Firestore com valor inicial `{ ultimoNumero: 0, semanaAtual: "2026-W26", updatedAt: now }`
- [ ] T002 Verificar se Firebase Auth está habilitado no console do Firebase com método Email/Password ativo
- [ ] T003 Criar conta administrativa no console do Firebase (email/senha) para testes
- [X] T004 Criar arquivo `public/songs/pedido.mp3` com som de alerta (ou placeholder) para notificação de novos pedidos
- [ ] T005 Criar índice composto no Firestore: coleção `pedidos` → `createdAt` (descendente) para listagem admin

---

## Phase 2: Foundational — Tipos, Serviços Base e Tema Admin

**Goal**: Estabelecer fundação técnica usada por todos os user stories.

- [X] T006 [P] Atualizar `src/types/index.ts`: adicionar `aguardando` ao `StatusPedido`, adicionar `numeroPedido?: number` e `motivoCancelamento?: string` ao `Pedido`
- [X] T007 [P] Criar serviço `src/services/sequencialService.ts` com `obterProximoNumero()` usando Firestore transaction em `config/sequencialPedidos`
- [X] T008 [P] Criar hook `src/hooks/admin/useAdminTheme.ts`: tema claro/escuro independente do tema público, persistência em `localStorage` com chave `diskfood-admin-theme`
- [X] T009 [P] Criar utilitários `src/utils/adminWhatsApp.ts`: `gerarMensagemRecebimento`, `gerarMensagemContato`, `gerarMensagemEntrega` — texto formal, sem emojis, saudação adaptativa por horário
- [X] T010 Atualizar `src/services/pedidoService.ts`: adicionar `listarTodos()`, `atualizarStatus()`, `atualizarTaxaEntrega()`; atualizar `criar()` para gerar `numeroPedido` via `sequencialService`

---

## Phase 3: User Story 1 — Login Administrativo (P1)

**Goal**: Proteger o painel admin com autenticação obrigatória.

**Independent Test**: Acessar `/admin` deslogado redireciona para `/admin/login`; login com credenciais válidas redireciona para `/admin`; sessão persiste após F5; logout funciona.

- [X] T011 Criar serviço `src/services/adminAuthService.ts`: `login(email, senha)`, `logout()`, `onAuthStateChanged()` usando Firebase Auth com `browserLocalPersistence`
- [X] T012 Criar store `src/store/adminStore.ts` (Zustand): estado `adminUser`, `isAuthenticated`, `isLoading`; ações `setAdminUser`, `login`, `logout`
- [X] T013 Criar componente `src/components/admin/AdminProtectedRoute.tsx`: verifica `adminStore.isAuthenticated`, redireciona `/admin/login` se não autenticado, exibe loader durante verificação
- [X] T014 Criar página `src/pages/AdminLoginPage.tsx`: formulário email + senha, validação, mensagem de erro, acessibilidade (`aria-required`, `role="alert"`, contraste)
- [X] T015 Atualizar `src/App.tsx`: adicionar rota `/admin/login` → `AdminLoginPage`; envolver rotas `/admin/*` em `AdminProtectedRoute`; adicionar `/admin/pedidos` → placeholder `AdminPedidosPage`

---

## Phase 4: User Story 2 — Tema Escuro no Painel Admin (P2)

**Goal**: Painel admin compatível com tema escuro.

**Independent Test**: Alternar tema muda toda a interface em <500ms; navegação entre páginas preserva tema; fechar e reabrir navegador preserva preferência.

- [X] T016 [P] Criar variáveis CSS admin em `src/styles/admin-theme.css`: `--admin-bg`, `--admin-surface`, `--admin-text`, `--admin-text-secondary`, `--admin-border`, `--admin-primary`, `--admin-primary-hover` para light e dark
- [X] T017 [P] Criar componente `src/components/admin/ThemeToggle.tsx`: botão com ícone lua/sol, alterna tema via `useAdminTheme`
- [X] T018 Atualizar `src/pages/AdminPage.tsx`: aplicar classe `admin-theme` no container; usar variáveis CSS admin em vez de classes Tailwind hardcoded (`bg-gray-50` → `bg-[var(--admin-bg)]`)
- [X] T019 Atualizar `src/components/admin/AdminSidebar.tsx`: compatibilizar com tema escuro; adicionar `ThemeToggle` no footer; adicionar botão de logout que chama `adminAuthService.logout()`
- [ ] T020 Atualizar componentes admin existentes (`EstabelecimentoForm`, `CategoriaList`, `ProdutoList`, etc.) para usar variáveis CSS admin

---

## Phase 5: User Story 3 — Envio de Pedido sem Redirecionamento WhatsApp (P1)

**Goal**: Cliente finaliza pedido e recebe confirmação visual; pedido salvo com status "Aguardando".

**Independent Test**: Finalizar pedido exibe modal de confirmação (não redireciona WhatsApp); pedido aparece em `/pedidos` com status "Aguardando"; `numeroPedido` preenchido no Firestore.

- [X] T021 Criar componente `src/components/OrderConfirmationModal.tsx`: modal com mensagem "Pedido enviado! Em instantes você receberá uma mensagem do estabelecimento...", botão "Ver meus pedidos" → navega `/pedidos`, botão "Continuar comprando" → fecha modal
- [X] T022 Atualizar `src/pages/HomePage.tsx` — `handleEnviarPedido`: remover `window.open(url, '_blank')`; manter salvamento no Firestore; após salvar, exibir `OrderConfirmationModal`
- [X] T023 [P] Atualizar `src/hooks/useWhatsAppMessage.ts`: manter funções para mensagens (ainda usadas pelo admin); renomear/adaptar se necessário para evitar confusão com `adminWhatsApp.ts`

---

## Phase 6: User Story 4 — Gestão de Pedidos no Painel Admin (P1)

**Goal**: Admin visualiza, aceita, cancela e gerencia status dos pedidos em tempo real.

**Independent Test**: Pedido criado pelo cliente aparece em `/admin/pedidos` em <3s; som toca; admin consegue aceitar, definir frete, cancelar, enviar para entrega e finalizar.

- [X] T024 Criar hook `src/hooks/admin/useAdminPedidos.ts`: listener `onSnapshot` de todos os pedidos ordenados por `createdAt` desc; estado `pedidos`, `pedidosAguardando`; efeito colateral: tocar `public/songs/pedido.mp3` quando `pedidosAguardando.length` aumenta
- [X] T025 [P] Criar componente `src/components/admin/AdminPedidoCard.tsx`: card resumido com número do pedido, nome cliente, telefone, resumo itens, total, status badge, botão "Expandir"
- [X] T026 [P] Criar componente `src/components/admin/AdminPedidoModal.tsx`: modal centralizado com todos os detalhes do pedido; ações condicionais por status (Receber/Cancelar/Enviar/Finalizar/Contato); input de frete (opcional, zero = grátis); input de motivo cancelamento (opcional)
- [X] T027 Criar página `src/pages/AdminPedidosPage.tsx`: usa `useAdminPedidos`; renderiza lista cascata de `AdminPedidoCard`; gerencia estado do modal; exibe badge com count de "Aguardando"
- [X] T028 Atualizar `src/App.tsx`: rota `/admin/pedidos` → `AdminPedidosPage` (já definida como placeholder no Phase 3)

---

## Phase 7: User Story 5 — Comunicação com Cliente pelo Admin (P2)

**Goal**: Admin envia mensagens pré-moldadas via WhatsApp a partir do painel.

**Independent Test**: Botões "Cliente" e "Entrar em contato" abrem WhatsApp com textos corretos, sem emojis, editáveis.

- [X] T029 [P] Integrar `gerarMensagemRecebimento` em `AdminPedidoModal`: botão "Cliente" abre WhatsApp com confirmação de recebimento (status `em_preparo`)
- [X] T030 [P] Integrar `gerarMensagemContato` em `AdminPedidoModal`: botão "Entrar em contato" abre WhatsApp com template genérico editável
- [X] T031 Integrar `gerarMensagemEntrega` em `AdminPedidoModal`: ao clicar "Enviar para entrega", abre WhatsApp com notificação de saída para entrega

---

## Phase 8: User Story 6 — Acompanhamento de Status pelo Cliente (P2)

**Goal**: Cliente visualiza status atualizado em tempo real na tela `/pedidos`.

**Independent Test**: Alterar status no admin reflete na tela `/pedidos` do cliente em tempo real; pedidos cancelados exibem motivo.

- [X] T032 [P] Atualizar `src/components/OrderHistoryItem.tsx`: exibir status atual com badge colorido; se `cancelado`, exibir `motivoCancelamento` se existir; se `aguardando`, exibir mensagem "Aguardando confirmação do estabelecimento"
- [X] T033 [P] Atualizar `src/components/OrderDetail.tsx`: exibir status completo; exibir `taxaEntrega` real e `total` recalculado; se `cancelado`, exibir motivo
- [X] T034 Verificar `src/hooks/usePedidos.ts`: garantir que listener `onSnapshot` está ativo para refletir mudanças de status em tempo real

---

## Phase 9: Polish & Cross-Cutting Concerns

**Goal**: Ajustes finais, validação e garantia de qualidade.

- [ ] T035 Verificar todos os componentes admin para conformidade com tema escuro (contraste, legibilidade)
- [ ] T036 Adicionar tratamento de erro amigável quando admin tenta acessar sem internet (tela offline)
- [ ] T037 Verificar acessibilidade: todos os campos obrigatórios com `aria-required="true"`, mensagens de erro com `role="alert"`, contraste WCAG 2.1 AA
- [X] T038 Executar `npm run build` e corrigir todos os erros de TypeScript
- [ ] T039 Executar cenários de validação do `quickstart.md` (mínimo: Cenários 1, 3, 4)

---

## Dependency Graph

```
Phase 1 (Setup)
    │
    ▼
Phase 2 (Foundational)
    │
    ├──► Phase 3 (US1: Login) ──► Phase 4 (US2: Tema)
    │                                 │
    ├──► Phase 5 (US3: Fluxo Cliente)
    │       │
    │       ▼
    ├──► Phase 6 (US4: Admin Pedidos)
    │       │
    │       ├──► Phase 7 (US5: WhatsApp)
    │       │
    │       └──► Phase 8 (US6: Status Cliente)
    │
    ▼
Phase 9 (Polish)
```

## Parallel Execution Opportunities

| Phase | Parallel Tasks |
|-------|---------------|
| Phase 2 | T006, T007, T008, T009, T010 (arquivos independentes) |
| Phase 4 | T016, T017 (componentes de tema independentes) |
| Phase 5 | T023 (refactor hook WhatsApp) |
| Phase 6 | T025, T026 (card e modal independentes) |
| Phase 7 | T029, T030, T031 (integrações de mensagem independentes) |
| Phase 8 | T032, T033 (atualizações de componentes de cliente) |

## Suggested MVP Scope

Para entrega mínima viável:

1. **Phase 1**: Setup Firestore
2. **Phase 2**: Tipos + serviços base
3. **Phase 3 (US1)**: Login obrigatório
4. **Phase 5 (US3)**: Fluxo de pedido sem WhatsApp + confirmação
5. **Phase 6 (US4)**: Tela admin de pedidos (receber, cancelar, mudar status)

**Total MVP**: ~25 tasks. Tema escuro (US2) e comunicação WhatsApp refinada (US5) podem ser entregues em follow-up.

## Task Summary

| Phase | Tasks | Focus |
|-------|-------|-------|
| Phase 1 | 5 | Setup Firestore e ambiente |
| Phase 2 | 5 | Fundação: tipos, serviços, tema, WhatsApp utils |
| Phase 3 (US1) | 5 | Login admin obrigatório |
| Phase 4 (US2) | 5 | Tema escuro admin |
| Phase 5 (US3) | 3 | Fluxo cliente sem WhatsApp |
| Phase 6 (US4) | 4 | Gestão de pedidos admin |
| Phase 7 (US5) | 3 | Comunicação WhatsApp admin |
| Phase 8 (US6) | 3 | Status em tempo real no cliente |
| Phase 9 | 5 | Polish, build, testes |
| **Total** | **38** | |
