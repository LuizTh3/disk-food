# Implementation Plan: Perfil do Usuário, Mesas e Fluxo de Pedidos

**Branch**: `011-mesa-user-flow` | **Date**: 2026-06-25 | **Spec**: `specs/011-mesa-user-flow/spec.md`

**Input**: Feature specification from `/specs/011-mesa-user-flow/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Adicionar tela de perfil do cliente (Nome, Contato, Endereço) com edição, opção "Sair" com modal de confirmação, e gestão de Mesas no admin (CRUD). Substituir modalidade "Retirada" por "Mesa" no fluxo de pedidos: cliente seleciona mesa cadastrada ao finalizar, admin gerencia pedidos Mesa com fluxo Receber → Finalizar, flag "Em Preparo", filtro de status, e notificação WhatsApp com dados da mesa.

## Technical Context

**Language/Version**: TypeScript 5.5+, React 18.3

**Primary Dependencies**: react, react-dom, react-router-dom ^6.26, zustand ^4.5.5, firebase ^12.14, @cloudinary/react ^1.14, lucide-react ^0.439, tailwindcss ^3.4, vite ^5.4

**Storage**: Mock data (preparado para Firebase Firestore — Constitution V). Dados de perfil do cliente persistidos via zustand/persist no localStorage.

**Testing**: vitest ^4.1, @testing-library/react ^16.0, jsdom ^24.1

**Target Platform**: Web mobile-first (viewport 360px–428px), responsivo para desktop

**Project Type**: Aplicação web React SPA (interface cliente + painel admin, sem backend)

**Performance Goals**: Carregamento inicial <2s em 3G, transições suaves sem bloqueio de renderização

**Constraints**:
- Constitution I: Mobile-first e fluxo linear (sem interrupções obrigatórias)
- Constitution II: Separação total entre rotas/layouts admin e cliente
- Constitution III: Acessibilidade WCAG 2.1 AA — NON-NEGOTIABLE (alt, aria-required, aria-describedby, role="alert", contraste 4.5:1)
- Constitution IV: Código em pt-BR, imports explícitos (sem `*`)
- Constitution V: Dados preparados para Firebase Firestore/Cloudinary
- FR-009: Remover todo código/dados obsoletos de "Retirada"
- Modal "Sair" exige confirmação antes de desconectar
- Cancelamento de pedido Mesa exige motivo obrigatório (clarificação aprovada)
- Exclusão de mesa bloqueada se houver pedidos ativos (clarificação aprovada)

**Scale/Scope**: Estabelecimento único, <100 pedidos/dia, <10 usuários simultâneos, <50 mesas cadastradas

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I (Mobile-First e Fluxo Linear)
- ✅ Perfil do cliente é uma tela acessível pelo menu horizontal — não quebra fluxo linear.
- ✅ "Sair" é opção de menu lateral com confirmação modal — não é interrupção obrigatória.
- ✅ Selecão de Mesa ocorre no modal de finalização, mantendo fluxo carrinho → modalidade → WhatsApp.
- ✅ Pedido Mesa mantém fluxo linear: seleciona mesa → contato → observações → WhatsApp.

### Principle II (Separação de Interfaces)
- ✅ Tela "Mesas" (CRUD) é exclusiva do painel admin — sem exposição ao cliente.
- ✅ Perfil do cliente é exclusivo da interface cliente.
- ⚠️ GATE: verificar que rota de perfil cliente (`/perfil` ou similar) não conflita com rotas admin.

### Principle III (Acessibilidade e Segurança — NON-NEGOTIABLE)
- ✅ Dados de perfil do cliente (nome, telefone, endereço) não são expostos publicamente.
- ⚠️ GATE: Modal de confirmação "Sair" precisa de `role="alertdialog"`, foco gerenciado, aria-label.
- ⚠️ GATE: Formulário de perfil precisa de `aria-required="true"` em campos obrigatórios, mensagens de erro com `role="alert"`.
- ⚠️ GATE: Modal de cancelamento de pedido Mesa precisa de `aria-required="true"` no campo motivo.
- ⚠️ GATE: Cadastro/edição de mesas precisa de validação com `aria-describedby` e labels em pt-BR.
- ✅ Uploads de imagem não estão no escopo.

### Principle IV (Idioma e Padrões de Código)
- ✅ Toda UI em pt-BR (perfil, sair, mesas, status de pedido).
- ✅ Imports explícitos (sem `*`).
- ✅ Nomes de componentes e funções em pt-BR seguindo padrão existente.

### Principle V (Arquitetura de Dados Preparatória)
- ⚠️ GATE: Adicionar tipo `Mesa` ao modelo de dados (preparado para Firestore).
- ⚠️ GATE: Adicionar campo `mesaId` ao tipo `Pedido` para pedidos Mesa.
- ⚠️ GATE: Adicionar flag `emPreparo` ao esquema de pedido.
- ⚠️ GATE: Adicionar campo `endereco` ao tipo `Usuario` (já existe como `Endereco` opcional).
- ⚠️ GATE: Remover referências a `'retirada'` do tipo `TipoPedido`.
- ✅ Estrutura existente (zustand + persist) já suporta dados de usuário mockados.

**Gate Result**: PASS with conditions — novos tipos/entidades (Mesa, mesaId, endereço do usuário) e remoção de retirada devem ser verificados na reavaliação pós-design.

## Project Structure

### Documentation (this feature)

```text
specs/011-mesa-user-flow/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── admin/
│   │   ├── AdminSidebar.tsx          # Adicionar "Mesas" no menu (FR-007)
│   │   ├── MesaList.tsx              # US3: Lista de mesas (CRUD)
│   │   ├── MesaForm.tsx              # US3: Formulário de cadastro/edição de mesa
│   │   ├── MesaDeleteConfirm.tsx     # US3: Confirmação de exclusão
│   │   ├── AdminOrderCard.tsx        # US5: Flag "Em Preparo" (FR-019)
│   │   ├── AdminOrderActions.tsx     # US5: Botões Receber/Finalizar/Cancelar/Cliente
│   │   ├── CancelOrderModal.tsx      # US5: Modal de cancelamento com motivo
│   │   └── StatusFilter.tsx          # US6: Filtro de status (FR-020/021)
│   ├── cliente/
│   │   ├── PerfilForm.tsx            # US1: Formulário de perfil (Nome, Contato, Endereço)
│   │   ├── LogoutButton.tsx          # US2: Botão "Sair" no menu lateral
│   │   ├── LogoutConfirmModal.tsx    # US2: Modal de confirmação de saída
│   │   └── CheckoutModal.tsx         # US4: Seletor de mesa + campos contato/nome/obs
│   └── shared/
│       └── MesaSelector.tsx          # US4: Seletor de mesas (reutilizável)
├── hooks/
│   ├── useMesaStore.ts              # State management para mesas
│   └── useWhatsAppTemplate.ts       # US5: Template WhatsApp para Mesa
├── types/
│   └── index.ts                      # Adicionar Mesa, mesaId, remover 'retirada'
├── store/
│   ├── userStore.ts                  # US1/2: Adicionar atualizarNome/Contato, limpar carrinho no logout
│   └── orderStore.ts                # Store de pedidos (mock para Mesa)
├── pages/
│   ├── AdminPage.tsx                # Adicionar rota Mesas
│   ├── AdminPedidosPage.tsx          # Adicionar filtro status + flag Em Preparo
│   ├── AdminMesasPage.tsx           # US3: Nova página de gestão de mesas
│   ├── PerfilPage.tsx               # US1/2: Nova página de perfil do cliente
│   └── HomePage.tsx                 # Adicionar link para perfil no menu horizontal
├── data/
│   └── mock.ts                      # Mock de mesas, atualizar pedidos
└── utils/
    ├── validators.ts                # Validar mesa duplicada, campos de perfil
    └── formatadores.ts              # Formatar status "em_preparo" para exibição
```

**Structure Decision**: Monorepo SPA (React + Vite). Admin e cliente compartilham `types/`, `utils/`, `store/`, `hooks/`. Novas páginas seguem convenção de `pages/`. Componentes específicos: admin em `components/admin/`, cliente em `components/cliente/`. Dados mockados em `data/mock.ts`. Stores em `store/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

Nenhuma violação identificada. Todos os gates são condicionais (acessibilidade + novos tipos + remoção retirada) e serão verificados na reavaliação pós-design.
