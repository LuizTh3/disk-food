# Implementation Plan: Refatoração do Fluxo de Pedidos

**Branch**: `010-refactor-order-flow` | **Date**: 2026-06-22 | **Spec**: `specs/010-refactor-order-flow/spec.md`

**Input**: Feature specification from `/specs/010-refactor-order-flow/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Refatorar o fluxo de pedidos no painel admin e modal de finalização: cards com resumo na lista, detalhes ao expandir, edição de frete em preparo, cancelamento em qualquer status (exceto Entregue/Retirado) com motivo obrigatório, formatação de telefone sem parênteses, mensagens WhatsApp reformuladas com envio via `wa.me`, e ponto de referência no formulário de delivery.

## Technical Context

**Language/Version**: TypeScript 5.5+, React 18.3

**Primary Dependencies**: react, react-dom, react-router-dom ^6.26, zustand ^4.5.5, firebase ^12.14, @cloudinary/react ^1.14, lucide-react ^0.439, tailwindcss ^3.4, vite ^5.4

**Storage**: Mock data (preparado para Firebase Firestore — Constitution V)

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
- Valor de frete >= R$ 0,00; 0 exibe "Frete: Grátis"
- Cancelamento sem notificação automática ao cliente (admin decide via wa.me)

**Scale/Scope**: Estabelecimento único, <100 pedidos/dia, <10 usuários simultâneos

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I (Mobile-First e Fluxo Linear)
- ✅ Feature opera em rotas admin separadas (Constitution II). Não afeta fluxo linear do cliente.
- ✅ Modal de finalização continua linear: carrinho → modalidade → confirmação → WhatsApp.

### Principle II (Separação de Interfaces)
- ✅ Todas as modificações (cards, detalhes, edição frete, cancelamento) são exclusivas do painel admin.
- ✅ Modal de finalização (telefone, ponto de referência) é interface do cliente — não há mistura de rotas.

### Principle III (Acessibilidade e Segurança — NON-NEGOTIABLE)
- ✅ Novos componentes do admin devem seguir padrões WCAG 2.1 AA.
- ⚠️ GATE: Modal de cancelamento (FR-007) precisa de `role="alertdialog"` ou similar, campo motivo com `aria-required="true"`, foco gerenciado.
- ⚠️ GATE: Campo de referência (FR-002) precisa de `aria-describedby` e labels em pt-BR.
- ⚠️ GATE: Mensagens de erro no formulário de telefone/referência devem usar `role="alert"`.
- ✅ Uploads de imagem não estão no escopo.

### Principle IV (Idioma e Padrões de Código)
- ✅ Código existente em pt-BR (nomes, comentários). Novos componentes seguirão o padrão.
- ✅ Imports explícitos (sem `*`).

### Principle V (Arquitetura de Dados Preparatória)
- ✅ Todas as entidades (pedido, item, endereço) já têm estrutura Firestore-compatível.
- ⚠️ Ponto de referência (FR-002) precisa ser adicionado ao tipo `Endereco`/`Pedido`.

**Gate Result**: PASS with conditions — accessibility requirements for new components and reference field addition must be verified in post-design re-check.

## Project Structure

### Documentation (this feature)

```text
specs/010-refactor-order-flow/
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
│   ├── admin/          # Admin-specific components
│   │   ├── AdminOrderCard.tsx       # US1: Card resumido
│   │   ├── AdminOrderDetail.tsx     # US2: Detalhes expandidos
│   │   ├── FreightEditor.tsx        # US3: Edição de frete
│   │   └── CancelOrderModal.tsx     # US4: Modal de cancelamento
│   ├── cliente/
│   │   └── CheckoutModal.tsx        # US5: Campo telefone reformatado
│   └── shared/
│       ├── OrderItems.tsx           # Itens do pedido (admin + cliente)
│       └── WhatsAppButton.tsx       # US6: Botão wa.me com template
├── hooks/
│   └── useWhatsAppTemplate.ts      # US6: Geração dos textos reformulados
├── types/
│   └── index.ts                     # Tipos: Endereco.referencia, Pedido
├── utils/
│   └── validators.ts               # Validação de frete, telefone
├── store/
│   ├── cartStore.ts                 # Carrinho (modal de finalização)
│   └── orderStore.ts               # Pedidos do admin
├── pages/
│   ├── AdminPage.tsx               # Painel admin (lista de pedidos)
│   └── HomePage.tsx                # Cliente (checkout)
└── data/
    └── mock.ts                     # Mock data atualizado

src/test/
└── ...                              # Testes existentes + novos
```

**Structure Decision**: Monorepo SPA (React + Vite). Admin e cliente compartilham `types/`, `utils/`, `store/`, `hooks/`, e `components/shared/`. Componentes específicos de admin ficam em `components/admin/`; específicos de cliente em `components/cliente/`. Novos arquivos seguem a mesma convenção.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

Nenhuma violação identificada. Todos os gates são condicionais (acessibilidade + adição de campo) e serão verificados na reavaliação pós-design.
