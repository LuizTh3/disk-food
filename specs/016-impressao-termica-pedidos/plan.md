# Implementation Plan: Impressão Térmica de Pedidos

**Branch**: `016-impressao-termica-pedidos` | **Date**: 2026-07-14 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/016-impressao-termica-pedidos/spec.md`

## Summary

Adicionar um botão "Imprimir" no modal de detalhes do pedido (`AdminPedidoModal`) no painel administrativo. Ao clicar, o navegador deve abrir a caixa de diálogo de impressão com um layout otimizado para bobina térmica de 80mm, utilizando fonte grande (mínimo 14pt) e negrito para garantir legibilidade. O conteúdo deve conter todas as informações do pedido, incluindo status, descontos/cupons, dados do cliente, itens, valores e forma de pagamento.

## Technical Context

**Language/Version**: TypeScript 5.5 / React 18

**Primary Dependencies**: React, Vite, Tailwind CSS, React Router DOM, Zustand, Lucide React

**Storage**: N/A — reutiliza os dados mockados/existentes do pedido via `pedidoService` e `useOrderDeliveryStore`

**Testing**: Vitest + React Testing Library + jsdom

**Target Platform**: Web (navegadores desktop e mobile, foco em desktop para o painel admin)

**Project Type**: Single-page web application (SPA)

**Performance Goals**: Caixa de diálogo de impressão aberta em menos de 2 segundos após o clique

**Constraints**:
- Largura máxima de impressão: 80mm
- Fonte dos dados principais: mínimo 14pt equivalentes, negrito
- Sem instalação adicional no navegador (usar APIs nativas de impressão)
- Sem alterações no backend/serviços externos

**Scale/Scope**: Painel administrativo para um único estabelecimento; impressão sob demanda de pedidos individuais

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Observação |
|-----------|--------|------------|
| I. Mobile-First e Fluxo Linear | ✅ Pass | Funcionalidade restrita ao painel admin; não afeta o fluxo do cliente. Layout de impressão otimizado para bobina térmica, não para tela. |
| II. Separação de Interfaces | ✅ Pass | Botão e visualização de impressão ficam no módulo admin (`src/components/admin`), sem alterar interface pública. |
| III. Acessibilidade e Segurança | ✅ Pass | Botão de impressão terá `aria-label`. Dados do pedido são renderizados pelo React (sanitização implícita). Não há upload de arquivos. Contraste do comprovante impresso deve ser alto (preto/branco padrão). |
| IV. Idioma e Padrões de Código | ✅ Pass | Nomes de componentes/funções e docstrings em português brasileiro; imports explícitos. |
| V. Arquitetura de Dados Preparatória | ✅ Pass | Reutiliza tipos e serviços existentes (`Pedido`, `ItemPedidoFirestore`, `pedidoService`); adiciona campos opcionais `desconto` e `cupom` em `Pedido` para atender à especificação, sem reescrita arquitetural. |

Nenhuma violação de constituição identificada.

## Project Structure

### Documentation (this feature)

```text
specs/016-impressao-termica-pedidos/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── components/
│   └── admin/
│       ├── AdminPedidoModal.tsx      # adicionar botão Imprimir
│       └── AdminPedidoPrintView.tsx  # novo: layout de impressão térmica
├── utils/
│   └── printOrder.ts                 # novo: helpers de formatação para impressão
├── types/
│   └── index.ts                      # existente — campos opcionais `desconto` e `cupom` adicionados em `Pedido`
└── test/
    └── components/
        └── admin/
            └── AdminPedidoPrintView.test.tsx  # novo: testes de renderização do layout
```

**Structure Decision**: Manter a funcionalidade totalmente dentro do módulo admin. O componente de visualização de impressão será criado em `src/components/admin` para reaproveitar os tipos e formatação existentes. Helpers de formatação ficam em `src/utils` seguindo o padrão atual do projeto.

## Complexity Tracking

> Sem violações de constituição ou complexidade adicional a justificar.
