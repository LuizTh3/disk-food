# Implementation Plan: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Branch**: `013-refactor-config-delivery` | **Date**: 2026-06-25 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/013-refactor-config-delivery/spec.md`

## Summary

Refatorar a página de configurações do estabelecimento movendo-a de `/admin` para `/configuracoes`, transformar `/admin` em uma tela de manutenção para futuro dashboard, implementar um novo fluxo de estados para pedidos delivery em `/pedidos` com integração WhatsApp e coleta de motivos obrigatórios, adicionar funcionalidade de redefinição de senha do administrador, coletar imagens de produtos no histórico de pedidos em `/pedidos/{slug}`, e aumentar o tamanho de imagens no modal de produtos.

## Technical Context

**Language/Version**: TypeScript 5.5+, React 18.3+

**Primary Dependencies**: React, React Router DOM v6, Zustand, Firebase (Auth + Firestore), Cloudinary, Tailwind CSS, Lucide React

**Storage**: Firebase Firestore (dados), Firebase Authentication (credenciais), Cloudinary (imagens)

**Testing**: Vitest, React Testing Library, jsdom

**Target Platform**: Web (mobile-first, responsivo via centralização de conteúdo)

**Project Type**: Web application (SPA com Vite)

**Performance Goals**: Carregamento inicial < 2s em 3G; transições de estado em pedidos < 300ms

**Constraints**: Mobile-first como diretriz de layout; separação clara entre painel admin e interface pública; acessibilidade WCAG 2.1 AA

**Scale/Scope**: Único estabelecimento, admin único (admin@frutos.com), até ~100 pedidos/dia

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Status | Observações |
|-----------|--------|-------------|
| I. Mobile-First e Fluxo Linear | ✅ PASS | Todas as mudanças são no painel admin; fluxo do cliente não é alterado. Aumento de imagem no modal melhora experiência mobile. |
| II. Separação de Interfaces | ✅ PASS | `/configuracoes` continua sendo painel admin, separado da interface pública. |
| III. Acessibilidade e Segurança | ✅ PASS | Campos de senha terão `aria-required`, mensagens de erro com ícone/texto. Uploads não são parte desta feature. |
| IV. Idioma e Padrões de Código | ✅ PASS | Código e documentação em pt-BR. Imports explícitos serão mantidos. |
| V. Arquitetura de Dados Preparatória | ✅ PASS | Firebase Auth e Firestore já são a stack atual; redefinição de senha usa Firebase Auth nativo. |

## Project Structure

### Documentation (this feature)

```text
specs/013-refactor-config-delivery/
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
├── components/          # Componentes reutilizáveis (modais, botões, cards)
├── constants/           # Constantes de rotas, estados de pedido, mensagens
├── data/                # Dados mockados e adaptadores Firebase
├── hooks/               # Hooks customizados (auth, pedidos, configurações)
├── pages/               # Páginas principais (/admin, /configuracoes, /pedidos, /pedidos/{slug})
├── services/            # Serviços de API (Firebase, Cloudinary, WhatsApp)
├── store/               # Zustand stores (pedidos, configurações, auth)
├── styles/              # Estilos globais e Tailwind
├── test/                # Utilitários de teste
├── types/               # Tipagens TypeScript globais
└── utils/               # Funções utilitárias (formatadores, validadores)
```

**Structure Decision**: Estrutura existente de SPA React será mantida. As mudanças serão principalmente em:
- `src/pages/admin/` → nova rota `/configuracoes` e alteração em `/admin`
- `src/pages/pedidos/` → novo fluxo de estados delivery
- `src/pages/pedidos/[slug]/` → coleta de imagens no histórico
- `src/components/product/` → aumento de imagem no modal
- `src/store/` → novos estados e ações para o fluxo de pedidos delivery
- `src/types/` → atualização de tipos de pedido e configurações

## Complexity Tracking

> Sem violações de constituição identificadas. Nenhuma complexidade adicional requer justificativa.
