# Research: Página Inicial do Cardápio

**Feature**: 001-pagina-inicial-cardapio
**Date**: 2026-06-08

## Decisions

### Stack
- **React + Vite + TypeScript**: Build rápido, HMR eficiente, type safety
- **Tailwind CSS**: Utility-first, responsivo mobile-first, customização de tema via variáveis
- **React Router DOM**: Roteamento client-side para separação de rotas públicas e admin
- **Zustand**: Gerenciamento de estado leve para carrinho; persistência via `localStorage` middleware
- **Google Fonts (Inter + Sora)**: Inter para corpo (legibilidade), Sora para títulos (identidade visual)

### Data Strategy
- Mock JSON local em `/src/data` para simulação de backend
- Estrutura tipada em TypeScript para facilitar migração futura para Firestore
- Imagens via Unsplash Source para protótipo; substituir por Cloudinary em produção

### Navigation UX
- Barra de categorias `sticky` com `position: sticky` para acesso contínuo
- Scroll suave com `scrollIntoView({ behavior: 'smooth' })`
- Detecção de categoria ativa via `IntersectionObserver` (scroll spy)

## Rationale

- **Zustand sobre Redux/Context**: Menos boilerplate, persistência simples, ideal para estado local do carrinho
- **Tailwind sobre CSS Modules**: Velocidade de prototipação, responsividade nativa, tema customizável via CSS variables
- **Mock JSON**: Permite desenvolvimento independente de backend; estrutura espelha futura coleção Firestore

## Alternatives Considered

- **Context API para carrinho**: Rejeitado por necessidade de re-renderização em toda árvore; Zustand é mais eficiente
- **Styled-components**: Rejeitado para manter simplicidade e alinhamento com Tailwind (já definido no plano técnico)
- **Next.js**: Rejeitado por ser overkill para SPA estático; Vite oferece build mais rápido e menos complexidade
