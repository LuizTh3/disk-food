# Implementation Plan: Usuário, Histórico de Pedidos e Perfil de Produtos

**Branch**: `006-usuario-historico-pedidos` | **Date**: 2026-06-18 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/006-usuario-historico-pedidos/spec.md`

**User Request**: "Continue mantendo design moderno e elegante."

## Summary

Implementar cadastro de usuários via número de celular + OTP (sem senha), histórico de pedidos com paginação e tela de detalhes do pedido. O modal de cadastro deve aparecer automaticamente na tela inicial para usuários não logados. Os campos de nome, telefone e endereço devem ser preenchidos automaticamente em pedidos futuros. O design deve permanecer moderno e elegante, alinhado com a identidade visual existente do DiskFood.

## Technical Context

**Language/Version**: TypeScript 5.5 + React 18.3

**Primary Dependencies**: React, React Router DOM v6, Zustand, Firebase v12 (Firestore, Auth para verificação de telefone), Tailwind CSS, Lucide React

**Storage**: Firebase Firestore (novas coleções: `usuarios`, `pedidos`)

**Testing**: Vitest + React Testing Library + jsdom

**Target Platform**: Web (browser, mobile-first responsive)

**Project Type**: Web application (SPA)

**Performance Goals**: Cadastro < 30s; preenchimento automático < 2s; carregamento do histórico < 3s

**Constraints**: Mobile-first layout; código em pt-BR; design moderno e elegante (identidade visual existente); sem pagamentos processados

**Scale/Scope**: ~100-1000 usuários; ~10-50 pedidos/usuário/mês

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Justificativa |
|---|---|---|
| I. Mobile-First | ✅ Pass | Modal de cadastro e telas de histórico responsivos; fluxo linear mantido |
| II. Separação de Interfaces | ✅ Pass | Funcionalidades de cliente permanecem em `/`; admin em `/admin` separado |
| III. Acessibilidade | ✅ Pass | `alt` em imagens de produtos no histórico, `aria-required` nos campos de cadastro, `role="alert"` em erros de OTP, contraste WCAG AA mantido |
| IV. Idioma (pt-BR) | ✅ Pass | Todo código, comentários e docstrings em Português Brasileiro |
| V. Dados Preparatória | ✅ Pass | Firebase Firestore já integrado; estrutura reutiliza padrões existentes de services e hooks |

**Re-check after Phase 1**: ✅ Todos os princípios mantidos no design.

## Project Structure

### Documentation (this feature)

```text
specs/006-usuario-historico-pedidos/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (NOT created by /speckit.plan)
```

### Source Code (repository root)

Novos arquivos e modificações no projeto existente:

```text
src/
├── App.tsx                        # Adicionar rota /pedidos e /pedidos/:id
├── components/
│   ├── LoginModal.tsx             # Modal de cadastro/login com OTP
│   ├── OTPVerification.tsx        # Tela de confirmação de código OTP
│   ├── Sidebar.tsx                # Adicionar link "Pedidos" (modificar)
│   ├── OrderHistory.tsx           # Tela de histórico de pedidos
│   ├── OrderHistoryItem.tsx       # Item do histórico (card resumido)
│   ├── OrderDetail.tsx            # Tela de detalhes do pedido
│   ├── OrderDetailItem.tsx        # Item individual no detalhe do pedido
│   ├── EmptyOrderState.tsx        # Estado vazio para histórico de pedidos
│   ├── CustomerInfo.tsx           # Modificar para preenchimento automático
│   ├── DeliveryForm.tsx           # Modificar para preenchimento automático
│   └── PickupForm.tsx             # Modificar para preenchimento automático
├── services/
│   ├── usuarioService.ts          # CRUD de usuários e verificação OTP
│   ├── pedidoService.ts           # CRUD de pedidos e histórico
│   └── firebase.ts                # Adicionar Firebase Auth (phone)
├── hooks/
│   ├── useUsuario.ts              # Hook para perfil do usuário logado
│   ├── usePedidos.ts              # Hook para histórico de pedidos
│   └── useAuth.ts                 # Hook para estado de autenticação
├── store/
│   ├── cartStore.ts               # Modificar para merge de itens repetidos
│   └── userStore.ts               # Novo: estado do usuário logado
├── types/
│   └── index.ts                   # Adicionar tipos Usuario, Pedido, StatusPedido
└── utils/
    ├── validators.ts              # Adicionar validação de celular
    └── formatters.ts              # Adicionar máscara de celular
```

**Structure Decision**: Manter estrutura flat existente. Novos componentes em `src/components/` seguindo padrão kebab-case ou PascalCase conforme projeto. Services em `src/services/` (padrão já estabelecido). Hooks em `src/hooks/` (novos hooks de cliente ao nível root; admin permanece em `src/hooks/admin/`).

## Complexity Tracking

> No violations detected. All complexity justified by Constitution principles.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| Nenhuma | — | — |

## Phase 0: Research

Ver [research.md](research.md)

## Phase 1: Design

### Data Model

Ver [data-model.md](data-model.md)

### Contracts

Ver [contracts/](contracts/)

### Quickstart

Ver [quickstart.md](quickstart.md)

## Phase 2: Tasks

Gerado via `/speckit.tasks`
