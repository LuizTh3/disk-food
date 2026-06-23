# Implementation Plan: Produto Dinâmico

**Branch**: `009-produto-dinamico` | **Date**: 2026-06-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-produto-dinamico/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command.

## Summary

Adicionar o tipo de produto "Dinâmico" ao seletor de tipos do formulário existente (`ProdutoForm`), permitindo que o admin configure subcategorias (Gratuito/Pago/Dinâmico) com itens e limites de seleção. O cliente visualiza um modal com seletor de quantidade por item, e o carrinho exibe o produto como grupo pai-filho com valor total somado.

## Technical Context

**Language/Version**: TypeScript 5.5+

**Primary Dependencies**: React 18, React Router DOM v6, Zustand, Firebase Firestore (mock inicial), Cloudinary, Tailwind CSS

**Storage**: Firebase Firestore (dados mockados inicialmente, estrutura preparada para migração futura)

**Testing**: Vitest + React Testing Library

**Target Platform**: Web — mobile-first (viewport 360px–428px), desktop centralizado

**Project Type**: Web application (SPA frontend + Firebase backend)

**Performance Goals**: Modal do produto dinâmico abre em <500ms; re-renderizações只在 alterações de estado

**Constraints**: Mobile-first (360px–428px), fluxo linear (navegar → selecionar → carrinho → modalidade → WhatsApp), sem interrupções obrigatórias

**Scale/Scope**: Estabelecimento único, até ~50 produtos dinâmicos, cada um com até ~10 subcategorias e ~20 itens por subcategoria

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Avaliação | Status |
|-----------|-----------|--------|
| **I. Mobile-First e Fluxo Linear** | Modal de seleção e carrinho pai-filho seguem o padrão mobile-first existente. O fluxo do cliente não é interrompido — o modal é aberto por ação do usuário. | ✅ Aprovado |
| **II. Separação de Interfaces** | Alterações no formulário admin (`ProdutoForm`) ficam no módulo admin. Modal de seleção do cliente fica no módulo público. Nada compartilhado entre rotas. | ✅ Aprovado |
| **III. Acessibilidade e Segurança** | Modal deve ter `role="dialog"`, `aria-label`; inputs de quantidade com `aria-label`; avisos de cobrança com `role="alert"`. Dados sanitizados. | ✅ Aprovado (verificar na impl.) |
| **IV. Idioma e Padrões de Código** | Código e comentários em português. Imports explícitos, sem `*`. | ✅ Aprovado |
| **V. Arquitetura de Dados Preparatória** | Estrutura de tipos e serviços preparada para Firebase Firestore. Mock inicial segue a mesma interface. | ✅ Aprovado |

**GATE result**: ✅ All gates passed. Proceeding to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/009-produto-dinamico/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # (created by /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── admin/
│   │   ├── ProdutoForm.tsx          # [MODIFICAR] Adicionar seletor de 3 tipos
│   │   ├── SubcategoriaForm.tsx     # [CRIAR] Formulário de subcategoria
│   │   ├── SubcategoriaItemForm.tsx # [CRIAR] Formulário de item de subcategoria
│   │   └── ProdutoList.tsx          # [MODIFICAR] Exibir badge "Dinâmico" na lista
│   └── cliente/
│       ├── DynamicProductModal.tsx   # [CRIAR] Modal de seleção do produto dinâmico
│       └── DynamicProductCartItem.tsx # [CRIAR] Item do carrinho com estrutura pai-filho
├── types/
│   └── index.ts                     # [MODIFICAR] Adicionar tipos DinamicSubcategoria, DinamicItem, etc.
├── store/
│   ├── adminStore.ts                # [MODIFICAR] Estado admin para subcategorias/itens
│   └── cartStore.ts                 # [MODIFICAR] Suporte a itens pai-filho
├── services/
│   ├── produtoService.ts            # [MODIFICAR] Salvar produto dinâmico
│   └── dynamicProductService.ts     # [CRIAR] Serviço para dados mock
├── data/
│   └── mock.ts                      # [MODIFICAR] Adicionar dados mock de produtos dinâmicos
├── hooks/
│   └── admin/
│       └── useProdutoDinamico.ts    # [CRIAR] Hook para gerenciar subcategorias/itens
├── utils/
│   └── validators.ts               # [MODIFICAR] Validações para produto dinâmico
└── pages/
    └── AdminPage.tsx                # [MODIFICAR] (se necessário)

vitest.config.ts                     # (já existe)
```

**Structure Decision**: Optou-se por manter a estrutura existente (src/components/admin, src/components/cliente, etc.). Componentes novos seguem o padrão PascalCase com sufixo descritivo. A lógica de estado dos produtos dinâmicos fica no Zustand cartStore com estrutura aninhada.

## Complexity Tracking

> Não aplicável — nenhuma violação constitucional identificada.
