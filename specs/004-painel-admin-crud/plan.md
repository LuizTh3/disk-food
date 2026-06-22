# Implementation Plan: Painel Administrativo (CRUD)

**Branch**: `004-painel-admin-crud` | **Date**: 2026-06-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/004-painel-admin-crud/spec.md`

## Summary

Implementar um painel administrativo completo (CRUD) acessível via `/admin`, com persistência real no Firebase Firestore e upload de imagens via Cloudinary. O painel possui três seções: Estabelecimento (dados globais), Categorias (CRUD com ordenação) e Produtos (CRUD com preço único ou variações de tamanho). Todas as listagens tratam estados de loading, empty e error. Nenhum dado mock permanece — todos os dados vêm do Firestore.

## Technical Context

**Language/Version**: TypeScript 5.5 + React 18.3

**Primary Dependencies**: React, React Router DOM v6, Zustand, Firebase v12 (Firestore), Cloudinary React SDK, Tailwind CSS, Lucide React

**Storage**: Firebase Firestore (3 coleções: `estabelecimento`, `categorias`, `produtos`)

**Testing**: Vitest + React Testing Library + jsdom

**Target Platform**: Web (browser, mobile-first responsive)

**Project Type**: Web application (SPA)

**Performance Goals**: CRUD feedback visual < 2s; upload de imagem < 10s; sync de dados < 30s

**Constraints**: Mobile-first layout; sem autenticação nesta versão; imagens < 10MB (JPEG/PNG/WebP); código em pt-BR

**Scale/Scope**: Single establishment (singleton), ~20-50 categorias, ~100-500 produtos

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Justificativa |
|---|---|---|
| I. Mobile-First | ✅ Pass | Admin usa sidebar (desktop) → drawer (mobile); formulários responsivos |
| II. Separação de Interfaces | ✅ Pass | Admin em `/admin` com layout próprio; público em `/` separado |
| III. Acessibilidade | ✅ Pass | `alt` em imagens, `aria-required` em campos obrigatórios, `role="alert"` em erros, contraste WCAG AA |
| IV. Idioma (pt-BR) | ✅ Pass | Todo código, comentários e docstrings em Português Brasileiro |
| V. Dados Preparatória | ✅ Pass | Firebase Firestore já integrado; estrutura preparada para Auth futuro |

**Re-check after Phase 1**: ✅ Todos os princípios mantidos no design.

## Project Structure

### Documentation (this feature)

```text
specs/004-painel-admin-crud/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (NOT created by /speckit.plan)
```

### Source Code (repository root)

O projeto segue estrutura flat existente. Novos arquivos para admin:

```text
src/
├── App.tsx                        # Adicionar rota /admin
├── main.tsx                       # (sem alterações)
├── pages/
│   ├── HomePage.tsx               # (existente, atualizar para Firestore)
│   └── AdminPage.tsx              # Layout do painel admin com sidebar
├── components/
│   ├── admin/
│   │   ├── AdminSidebar.tsx       # Sidebar/drawer de navegação
│   │   ├── EstabelecimentoForm.tsx # Formulário de dados do estabelecimento
│   │   ├── CategoriaList.tsx      # Lista de categorias com CRUD
│   │   ├── CategoriaModal.tsx     # Modal de criar/editar categoria
│   │   ├── ProdutoList.tsx        # Lista de produtos agrupados por categoria
│   │   ├── ProdutoForm.tsx        # Formulário de criar/editar produto (página dedicada)
│   │   ├── ImageUploader.tsx      # Componente de upload com preview
│   │   ├── EmptyState.tsx         # Estado vazio reutilizável
│   │   ├── LoadingState.tsx       # Estado de loading reutilizável
│   │   └── ErrorState.tsx         # Estado de erro reutilizável
│   └── [componentes públicos existentes]
├── services/
│   ├── firebase.ts                # Configuração e inicialização do Firebase
│   ├── estabelecimentoService.ts  # CRUD do documento estabelecimento/config
│   ├── categoriaService.ts        # CRUD de categorias
│   ├── produtoService.ts          # CRUD de produtos
│   └── cloudinaryService.ts      # Upload de imagens para Cloudinary
├── hooks/
│   ├── admin/
│   │   ├── useEstabelecimento.ts  # Hook para dados do estabelecimento
│   │   ├── useCategorias.ts       # Hook para lista de categorias
│   │   ├── useProdutos.ts         # Hook para lista de produtos
│   │   └── useImageUpload.ts      # Hook para upload de imagem
│   └── [hooks existentes]
├── types/
│   └── index.ts                   # Adicionar novos tipos (Produto, Variação, etc.)
├── utils/
│   ├── validators.ts              # Adicionar validações de formulário
│   └── formatters.ts              # Adicionar formatadores (preço, tamanho)
└── store/
    └── [stores existentes]
```

**Structure Decision**: Manter estrutura flat existente. Admin code agrupado em `src/components/admin/` e `src/hooks/admin/` para separação clara. Services em `src/services/` (novo diretório). Não criar subdiretórios desnecessários para manter consistência com o projeto.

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
