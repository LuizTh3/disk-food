# Research: Splash Screen Inicial

**Date**: 2026-06-25
**Feature**: Splash Screen Inicial

## Decision: Tecnologia de Transição

**Decision**: Usar CSS transitions nativas (Tailwind `transition-opacity`) para o fade-out.

**Rationale**: 
- Sem dependência de bibliotecas externas (framer-motion, react-transition-group)
- Menor bundle size
- Performance nativa do browser (GPU-accelerated)
- Suficiente para um simples fade-out de 500-1000ms

**Alternatives considered**:
- Framer Motion: Overkill para uma única transição simples
- React Transition Group: Adiciona complexidade sem benefício significativo
- JavaScript animation (requestAnimationFrame): Mais verboso, sem vantagem sobre CSS

## Decision: Detecção de Performance Ruim

**Decision**: Usar timeout de 4 segundos como mecanismo único de detecção de travamento.

**Rationale**:
- Detectar performance via JavaScript (measure frame rate) é complexo e propenso a falsos positivos
- Timeout simples é confiável e previsível
- 4s é suficiente para vídeos curtos (3-5s) sem ser excessivo

**Alternatives considered**:
- requestAnimationFrame frame counting: Complexo, pode falhar em background tabs
- Performance API: Não mede travamento do vídeo especificamente

## Decision: localStorage vs sessionStorage vs Cookies

**Decision**: Usar localStorage com timestamp para controle de 12h.

**Rationale**:
- localStorage persiste entre sessões (necessário para ciclo de 12h)
- Cookies são overkill (não precisamos enviar para servidor)
- sessionStorage não persente entre sessões (não atende requisito de 12h)

**Alternatives considered**:
- sessionStorage: Não atende ciclo de 12h
- Cookies: Adiciona overhead de rede desnecessário
- IndexedDB: Overkill para uma única chave-valor

## Decision: Estratégia de Autoplay

**Decision**: Vídeo sempre com atributos `muted playsInline autoPlay`.

**Rationale**:
- `muted` é obrigatório para autoplay em mobile (iOS Safari, Chrome Android)
- `playsInline` evita fullscreen automático no iOS
- `autoPlay` inicia imediatamente quando possível
- Sem som = sem problema com políticas de autoplay

**References**:
- https://developer.mozilla.org/en-US/docs/Web/Media/Autoplay_guide
- https://webkit.org/blog/6784/new-video-policies-for-ios/

## Decision: Preferência Reduced Motion

**Decision**: Pular splash screen completamente quando `prefers-reduced-motion: reduce`.

**Rationale**:
- Conforme com WCAG 2.1 nível AA (criterion 2.2.2 Pause, Stop, Hide)
- Usuários com distúrbios vestibulares (vertigem, enjoo) são protegidos
- Abordagem mais segura que mostrar vídeo congelado ou estático

**References**:
- https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide.html
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
