# Data Model: Splash Screen Inicial

**Date**: 2026-06-25
**Feature**: Splash Screen Inicial

## localStorage Schema

### Chave: `diskfood_splash_last_seen`

```typescript
interface SplashScreenRecord {
  timestamp: number  // Unix timestamp em milissegundos da última exibição
}
```

**Exemplo**:
```json
{
  "timestamp": 1750867200000
}
```

### Ciclo de 12 Horas

```
DEVE_EXIBIR = (agora - timestamp) > (12 * 60 * 60 * 1000)
              OU timestamp === null
```

### Estados do Componente

```typescript
type SplashScreenState = 
  | 'idle'           // Verificando se deve exibir
  | 'visible'        // Splash screen ativa, vídeo reproduzindo
  | 'transitioning'  // Fade-out em progresso
  | 'hidden'         // Splash screen encerrada, página visível
  | 'skipped'        // Pulada por usuário, timeout ou preferência
```

### Fluxo de Estados

```
[idle] --(deve exibir)--> [visible]
[idle] --(não deve exibir)--> [hidden]
[visible] --(vídeo termina)--> [transitioning] --(fade concluído)--> [hidden]
[visible] --(timeout 4s)--> [skipped] --(fade rápido)--> [hidden]
[visible] --(clique/touch)--> [skipped] --(fade rápido)--> [hidden]
[visible] --(prefers-reduced-motion)--> [skipped] --> [hidden]
```

## Constantes

| Constante | Valor | Descrição |
|-----------|-------|-----------|
| `SPLASH_STORAGE_KEY` | `'diskfood_splash_last_seen'` | Chave no localStorage |
| `CYCLE_DURATION_MS` | `43200000` | 12 horas em milissegundos |
| `TIMEOUT_SECONDS` | `4` | Timeout máximo de segurança |
| `FADE_DURATION_MS` | `750` | Duração do fade-out (meio-termo entre 500-1000ms) |
