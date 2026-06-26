# Implementation Plan: Splash Screen Inicial

**Feature**: 014-splash-screen
**Branch**: `014-splash-screen`
**Spec**: `specs/014-splash-screen/spec.md`
**Date**: 2026-06-25

## Technical Context

**Stack**: React + Vite + TypeScript, Tailwind CSS
**Deployment**: Static build (Vite), SPA
**Storage**: localStorage (client-side only)
**Media**: MP4 video (public asset)

## Constitution Check

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Mobile-First e Fluxo Linear | ✅ Pass | Splash screen cobre tela cheia, não interrompe fluxo de pedido |
| II. Separação de Interfaces | ✅ Pass | Feature é apenas interface pública (cliente) |
| III. Acessibilidade e Segurança | ✅ Pass | Respeita `prefers-reduced-motion`, vídeo muted, skip por toque/clique |
| IV. Idioma e Padrões de Código | ✅ Pass | Código em pt-BR, imports explícitos |
| V. Arquitetura de Dados Preparatória | ✅ Pass | localStorage simples, sem dependência de backend |

## Architecture Overview

### Componente Principal
`SplashScreen` — Componente React que gerencia o ciclo de vida da splash screen:
- Verifica localStorage para determinar se deve exibir
- Renderiza vídeo centralizado com background
- Controla transição de fade-out
- Dispara callback ao finalizar

### Hook Customizado
`useSplashScreen` — Hook que encapsula toda a lógica:
- Leitura/escrita do timestamp no localStorage
- Cálculo de 12h desde última exibição
- Detecção de `prefers-reduced-motion`
- Gerenciamento de estado (visível/oculto/transicionando)

### Estrutura de Arquivos

```
src/
  components/
    SplashScreen.tsx          # Componente visual da splash
  hooks/
    useSplashScreen.ts        # Hook de controle de estado e lógica
  pages/
    HomePage.tsx              # Integração: renderiza SplashScreen condicionalmente
public/
  splash screen/
    splash1.mp4               # Vídeo da splash (já existe)
```

## Implementation Phases

### Phase 1: Hook e Lógica (Foundation)
- Implementar `useSplashScreen` hook
- Lógica de localStorage com timestamp
- Detecção de `prefers-reduced-motion`
- Cálculo de ciclo de 12h

### Phase 2: Componente Visual
- Implementar `SplashScreen` component
- Layout: vídeo centralizado, background
- Transição CSS fade-out (500-1000ms)
- Evento de clique/touch para skip

### Phase 3: Integração
- Adicionar SplashScreen ao `HomePage`
- Garantir pré-carregamento da página em paralelo
- Testar em mobile e desktop

### Phase 4: Testes e Validação
- Testar ciclo de 12h
- Testar prefers-reduced-motion
- Testar timeout de 4s
- Testar skip por clique

## Design Decisions

| Decision | Rationale |
|----------|-----------|
| Vídeo muted por padrão | Garante autoplay em todos os browsers (políticas modernas) |
| localStorage para controle | Simples, sem backend, persistência entre sessões |
| Ciclo de 12h | Balanceia frequência de reaparecimento com não-intrusividade |
| Fade-out CSS puro | Performance, não depende de bibliotecas de animação |
| Componente montado no root | Garante que renderize antes de qualquer outro conteúdo |

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Vídeo pesado atrasando carregamento | Timeout de 4s garante que não bloqueie indefinidamente |
| localStorage indisponível (modo privado) | Fallback: mostra splash uma vez por sessão (sessionStorage) |
| prefers-reduced-motion não detectado | Sempre verificar antes de renderizar vídeo |
| Múltiplas abas causando flicker | SplashScreen só renderiza no mount inicial da HomePage |

## Generated Artifacts

- `specs/014-splash-screen/research.md` — Decisões técnicas
- `specs/014-splash-screen/data-model.md` — Estrutura de dados (localStorage)
- `specs/014-splash-screen/quickstart.md` — Guia de validação manual
