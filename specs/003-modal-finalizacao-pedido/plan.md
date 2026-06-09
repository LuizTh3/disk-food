# Implementation Plan: Modal de Finalização de Pedido

**Branch**: `003-modal-finalizacao-pedido` | **Date**: 2026-06-08 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-modal-finalizacao-pedido/spec.md`

## Summary

Implementar o modal de finalização de pedido que abre ao clicar no carrinho flutuante. O modal permite revisar itens, selecionar tipo de pedido (retirada/delivery), preencher dados do cliente, escolher forma de pagamento e enviar o pedido via WhatsApp com mensagem formatada. Design full-screen em mobile e centralizado (max-w-lg) em desktop.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode) via Vite

**Primary Dependencies**: React 18+, Tailwind CSS, React Router DOM, Zustand, Lucide React

**Storage**: Mock JSON + localStorage (Zustand persist) — estrutura preparada para Firebase

**Testing**: Vitest + React Testing Library

**Target Platform**: Navegadores modernos — mobile-first, responsive

**Project Type**: web-application (frontend SPA)

**Performance Goals**: Abertura do modal < 300ms; validação em tempo real sem lag

**Constraints**: Largura mínima 340px; acessibilidade WCAG 2.1 AA; validação de formulário completa

**Scale/Scope**: Modal único com formulário multi-seção; ≤ 20 itens no carrinho

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Notas |
|-----------|--------|-------|
| I. Mobile-First e Fluxo Linear | ✅ Pass | Modal full-screen em mobile; fluxo linear: revisar → dados → enviar |
| II. Separação de Interfaces | ✅ Pass | Modal é parte da interface pública do cliente |
| III. Acessibilidade e Segurança | ⚠️ Check | Formulário exige `aria-required`, `aria-describedby`, `role="alert"`, labels claros |
| IV. Idioma e Padrões de Código | ✅ Pass | Código em pt-BR; imports explícitos |
| V. Arquitetura de Dados Preparatória | ✅ Pass | Dados do pedido estruturados para futura persistência em Firestore |

**Veredicto**: Aprovado para prosseguir. Nenhuma violação que exija justificativa.

## Project Structure

### Documentation (this feature)

```text
specs/003-modal-finalizacao-pedido/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (gerado por /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.tsx       # (já existe) — adicionar hook de abertura do modal
│   ├── FloatingCart.tsx  # (já existe) — adicionar onClick para abrir modal
│   ├── OrderModal.tsx   # Modal principal de finalização
│   ├── OrderItems.tsx   # Seção de itens do carrinho
│   ├── OrderTypeSelector.tsx  # Cards Retirada/Delivery
│   ├── DeliveryForm.tsx # Formulário de delivery (endereço, ref, contato, pagamento)
│   ├── PickupForm.tsx   # Formulário de retirada (endereço, contato)
│   ├── PaymentSelector.tsx   # Cards Pix/Dinheiro/Crédito/Débito
│   ├── CustomerInfo.tsx # Nome e observações
│   └── FormValidation.tsx   # Mensagens de erro acessíveis
├── hooks/               # Custom hooks
│   ├── useOrderForm.ts  # Hook de estado e validação do formulário
│   └── useWhatsAppMessage.ts  # Hook de geração da mensagem
├── store/               # Zustand store
│   └── cartStore.ts     # (já existe) — adicionar clear/ getters
├── types/               # Tipos TypeScript
│   └── index.ts         # (já existe) — adicionar tipos de pedido
├── utils/               # Utilitários
│   └── formatters.ts    # Formatação de preço, telefone, mensagem
└── constants/           # Constantes globais
    └── config.ts        # Número WhatsApp, endereço de retirada
```

**Structure Decision**: Single project SPA. O modal é um componente overlay reutilizável. Hooks de formulário separados para lógica de validação.

## Complexity Tracking

Nenhuma violação de Constitution Check identificada. A complexidade do modal é justificada por ser um formulário multi-etapas essencial para o fluxo de pedido.
