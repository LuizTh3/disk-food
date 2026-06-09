# Implementation Plan: Página Inicial do Cardápio

**Branch**: `001-pagina-inicial-cardapio` | **Date**: 2026-06-08 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-pagina-inicial-cardapio/spec.md`

## Summary

Implementar a página inicial do cardápio digital (DiskFood), com header do estabelecimento, menu lateral, navegação por categorias com tags sticky, listagem de itens por categoria, controles de quantidade (+/-) e carrinho flutuante com contador. Design responsivo (mobile-first, min-width 340px) com tema customizável via variáveis CSS.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode) via Vite

**Primary Dependencies**: React 18+, Tailwind CSS, React Router DOM, Zustand, Google Fonts (Inter + Sora)

**Storage**: Mock JSON local (`/src/data`) — estrutura preparada para futura migração Firebase Firestore

**Testing**: Vitest (unitário) + React Testing Library (componentes) — configurado no Vite

**Target Platform**: Navegadores modernos (Chrome, Safari, Firefox) — mobile-first, responsive

**Project Type**: web-application (frontend SPA)

**Performance Goals**: First Contentful Paint < 1.5s em 3G; scroll jank-free (60fps); transições de UI < 300ms

**Constraints**: Largura mínima 340px; sem autenticação nesta versão; acessibilidade WCAG 2.1 AA

**Scale/Scope**: Cardápio de pequeno/médio porte (≤ 200 itens, ≤ 20 categorias)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Notas |
|-----------|--------|-------|
| I. Mobile-First e Fluxo Linear | ✅ Pass | Layout mobile-first com adaptação desktop; fluxo linear mantido |
| II. Separação de Interfaces | ✅ Pass | Página pública (`/`) separada de futura rota `/admin` |
| III. Acessibilidade e Segurança | ⚠️ Check | Aplicar `alt` em imagens, `aria-required` em campos, `role="alert"` em erros, contraste 4.5:1 |
| IV. Idioma e Padrões de Código | ✅ Pass | Código e docstrings em pt-BR; imports explícitos; sem `*` imports |
| V. Arquitetura de Dados Preparatória | ✅ Pass | Mock JSON local com estrutura pronta para Firestore/Cloudinary |

**Veredicto**: Aprovado para prosseguir. Nenhuma violação que exija justificativa.

## Project Structure

### Documentation (this feature)

```text
specs/001-pagina-inicial-cardapio/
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
├── components/          # Componentes reutilizáveis (UI)
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── StoreInfoModal.tsx
│   ├── CategoryTags.tsx
│   ├── CategorySection.tsx
│   ├── ItemCard.tsx
│   ├── FloatingCart.tsx
│   ├── SkeletonLoader.tsx
│   └── Layout.tsx
├── pages/               # Páginas/rota
│   └── HomePage.tsx
├── data/                # Mock JSON local
│   ├── menu.json
│   └── store.json
├── hooks/               # Custom hooks
│   ├── useScrollSpy.ts
│   ├── useLocalStorage.ts
│   └── useStoreData.ts
├── types/               # Tipos TypeScript
│   └── index.ts
├── store/               # Zustand store
│   └── cartStore.ts
├── styles/              # Configuração de tema
│   ├── theme.css
│   └── fonts.css
└── App.tsx
```

**Structure Decision**: Single project SPA (frontend único). A separação de admin será feita em feature futura via rota `/admin`. Não há backend nesta versão.

## Complexity Tracking

Nenhuma violação de Constitution Check identificada. Não há necessidade de justificativas de complexidade.
