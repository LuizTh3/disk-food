# Quickstart: Splash Screen Inicial

**Date**: 2026-06-25

## Prerequisites

- Node.js 18+
- Branch `014-splash-screen` checked out
- Vídeo `public/splash screen/splash1.mp4` presente

## Setup

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

## Validation Scenarios

### Scenario 1: Primeira Visita

1. Abra o DevTools → Application → Local Storage → `http://localhost:5173`
2. Delete a chave `diskfood_splash_last_seen` se existir
3. Recarregue a página
4. **Expected**: Splash screen aparece com vídeo centralizado e background
5. Aguarde o vídeo terminar ou timeout de 4s
6. **Expected**: Fade-out suave ocorre, página inicial é revelada
7. Verifique localStorage: chave `diskfood_splash_last_seen` deve existir com timestamp recente

### Scenario 2: Acesso Dentro de 12h

1. Após Scenario 1, recarregue a página imediatamente
2. **Expected**: Splash screen NÃO aparece, página inicial é exibida diretamente

### Scenario 3: Acesso Após 12h

1. No DevTools, edite o timestamp em `diskfood_splash_last_seen` para uma data de mais de 12h atrás
2. Recarregue a página
3. **Expected**: Splash screen aparece novamente

### Scenario 4: Skip por Clique

1. Limpe o localStorage
2. Recarregue a página
3. Toque/clique na tela da splash
4. **Expected**: Splash screen desaparece imediatamente com fade-out rápido

### Scenario 5: Preferência Reduced Motion

1. No sistema operacional, ative "Reduzir movimento" / "Reduce motion"
2. Limpe o localStorage
3. Recarregue a página
4. **Expected**: Splash screen é pulada automaticamente, página inicial aparece diretamente

### Scenario 6: Timeout de Segurança

1. No DevTools, vá em Network → Throttling → "Slow 3G"
2. Limpe o localStorage
3. Recarregue a página
4. **Expected**: Se o vídeo não carregar em 4s, a splash é pulada automaticamente

## Running Tests

```bash
npm test
```

## Expected Coverage

- Exibição condicional baseada em timestamp
- Ciclo de 12 horas
- Transição de fade-out
- Skip por clique/touch
- Timeout de 4 segundos
- Respeito a prefers-reduced-motion
- Armazenamento e leitura do localStorage
