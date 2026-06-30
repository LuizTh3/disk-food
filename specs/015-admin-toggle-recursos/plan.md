# Implementation Plan: Admin Toggle Recursos

**Branch**: `015-admin-toggle-recursos` | **Date**: 2026-06-29 | **Spec**: specs/015-admin-toggle-recursos/spec.md

**Input**: Feature specification from `specs/015-admin-toggle-recursos/spec.md`

## Summary

Adicionar 3 controles administrativos: (1) toggle ativo/inativo para subcategorias e itens de produtos dinâmicos, (2) toggle de notificação sonora (pedido.mp3) em admin/configuracoes, (3) toggle Aberto/Fechado do estabelecimento em admin/configuracoes com indicador na página principal. Dados mockados inicialmente com estrutura preparada para Firebase Firestore.

## Technical Context

**Language/Version**: React 18, TypeScript 5.5

**Primary Dependencies**: firebase (12.14), zustand (4.5), tailwindcss (3.4), lucide-react, @dnd-kit

**Storage**: Firebase Firestore (`estabelecimento/config` singleton + inline em documentos `produtos`)

**Testing**: Vitest + @testing-library/react

**Target Platform**: Web — mobile-first responsivo

**Project Type**: Single-page application (Vite + React) com Firebase como backend

**Performance Goals**: Toggles refletem no前端 em <500ms após salvamento no Firestore; som é reproduzido em <2s após detecção de novo pedido

**Constraints**: 
- Mobile-first (constitution I)
- Separação total entre admin e cliente (constitution II)
- Acessibilidade WCAG 2.1 AA — status Aberto/Fechado não pode depender apenas de cor (constitution III)
- Código e documentação em Português Brasileiro (constitution IV)
- Dados mockados → estrutura preparada para Firebase (constitution V)

**Scale/Scope**: Único estabelecimento, documento `estabelecimento/config` singleton

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Mobile-First e Fluxo Linear
- **Gate**: O cliente não pode ter o fluxo de pedido interrompido desnecessariamente.
- **Status**: ✅ OK — Aberto/Fechado apenas bloqueia finalização (FR-006), visualização permanece livre. Item inativado remove do carrinho com notificação, não bloqueia o fluxo.

### II. Separação de Interfaces
- **Gate**: Admin e cliente em rotas e módulos distintos.
- **Status**: ✅ OK — Toggles de som e Aberto/Fechado estão em `/admin/configuracoes` (rota admin). Indicador Aberto/Fechado fica no Header público (rota cliente), lido do Firestore.

### III. Acessibilidade e Segurança (NON-NEGOTIABLE)
- **Gate**: Indicador Aberto/Fechado deve ter texto e/ou ícone, não apenas cor. Mensagens de erro de toggle devem usar `role="alert"`.
- **Status**: ✅ OK — FR-007 exige "texto e/ou ícone, não apenas cor". Edge case de falha no salvamento exibe mensagem com `role="alert"` por padrão.

### IV. Idioma e Padrões de Código
- **Gate**: Código, comentários e docstrings em Português Brasileiro.
- **Status**: ✅ OK — Padrão já seguido no projeto.

### V. Arquitetura de Dados Preparatória
- **Gate**: Dados mockados com estrutura compatível com Firebase Firestore.
- **Status**: ✅ OK — `ativo` será adicionado inline nas interfaces `Subcategoria` e `SubcategoriaItem` (mesmo padrão atual). `aberto` e `somAtivo` serão campos no `estabelecimento/config` (Firestore) com fallback mockado.

**Resultado**: GATE PASSED — nenhuma violação.

### Pós-design (re-check)

Após gerar data-model.md, contracts/ e quickstart.md, todos os princípios permanecem atendidos:

| Princípio | Verificação |
|-----------|------------|
| I. Mobile-First e Fluxo Linear | Aberto/Fechado não interrompe navegação — bloqueia só finalização. Item inativado remove do carrinho com notificação. |
| II. Separação de Interfaces | Toggles em `/admin/configuracoes`. Header lê `aberto` via Firestore. Sem acoplamento. |
| III. Acessibilidade e Segurança | Indicador tem ícone + texto (lucide-react). Falha de toggle usa `role="alert"`. |
| IV. Idioma e Padrões | Toda documentação em Português Brasileiro. |
| V. Arquitetura de Dados Preparatória | `ativo` inline (Firestore compatível). `aberto`/`somAtivo` no singleton `estabelecimento/config`. Mockados em `mock.ts`. |

## Project Structure

### Documentation (this feature)

```text
specs/015-admin-toggle-recursos/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (service interfaces)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── admin/
│   │   └── SubcategoriaToggle.tsx   # [NEW] Toggle visibilidade subcategoria/item
│   ├── cliente/
│   ├── Header.tsx                    # [MODIFY] Adicionar indicador Aberto/Fechado
│   ├── FloatingCart.tsx              # [MODIFY] Bloquear pedido se fechado
│   └── ...
├── hooks/
│   ├── admin/
│   │   ├── useProdutoDinamico.ts     # [MODIFY] Suporte a toggle ativo/inativo
│   │   ├── useAdminPedidos.ts        # [MODIFY] Respeitar toggle somAtivo
│   │   └── useSettingsToggles.ts     # [NEW] Hook para aberto + somAtivo
│   ├── usePublicData.ts              # [MODIFY] Expor aberto/fechado
│   └── ...
├── pages/
│   ├── admin/
│   │   └── ConfiguracoesPage.tsx     # [MODIFY] Adicionar seções Aberto/Fechado + Som
│   └── HomePage.tsx                  # [MODIFY] Bloquear envio se fechado
├── services/
│   ├── estabelecimentoService.ts     # [MODIFY] Suporte a aberto + somAtivo
│   ├── dynamicProductService.ts      # [MODIFY] Suporte a ativo/inativo
│   └── ...
├── types/
│   └── index.ts                      # [MODIFY] Adicionar ativo a Subcategoria/Item
└── store/
    └── ...                           # (nenhuma store nova necessária)
```

**Structure Decision**: Single project (Vite + React SPA) com Firebase como backend. A estrutura existente é mantida — todas as alterações são adições/modiificações localizadas.

## Complexity Tracking

> Nenhuma violação constitucional identificada. Sem justificativas de complexidade necessárias.
