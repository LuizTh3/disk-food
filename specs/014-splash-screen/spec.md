# Feature Specification: Splash Screen Inicial

**Feature Branch**: `014-splash-screen`

**Created**: 2026-06-25

**Status**: Draft

**Input**: User description: "Tela splash screen na página inicial. Quero implementar um splash screen na página inicial, apenas quanto o usuário acessar o site pela primeira vez na tela inicial(para evitar de ficar chato). Vou utilizar um vídeo.mp4 que está em public/splash screen/splash1.mp4. Ele vai ficar centralizado no meio da tela e de fundo será um background. assim dá mais tempo para os componentes renderizar. Se possível, caso haja travamento em processamento ruim, pule. Deve haver uma suaviazação, tipo uma trasição de desligamento ao final da slash screen."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Primeiro Acesso com Splash Screen (Priority: P1)

Como cliente, quando acesso o site pela primeira vez, quero ver uma tela de apresentação com o vídeo da marca centralizado, para ter uma experiência de marca memorável enquanto a aplicação carrega.

**Why this priority**: É o fluxo principal da feature. Define a primeira impressão do usuário e aproveita o tempo de carregamento para reforçar a identidade visual da marca.

**Independent Test**: Pode ser testado limpando o localStorage e acessando a página inicial. O splash screen deve aparecer com o vídeo centralizado e transição suave de saída.

**Acceptance Scenarios**:

1. **Given** que é a primeira visita do usuário (sem registro no localStorage), **When** ele acessa a página inicial, **Then** a splash screen aparece cobrindo toda a tela com o vídeo centralizado
2. **Given** que a splash screen está ativa, **When** o vídeo termina ou o tempo máximo é atingido, **Then** ocorre uma transição suave de desligamento (fade-out) antes de revelar a página inicial
3. **Given** que o dispositivo tem processamento limitado, **When** detecta-se travamento ou performance ruim, **Then** o splash screen é pulado automaticamente e a página inicial é exibida

---

### User Story 2 - Acessos Subsequentes sem Splash Screen (Priority: P1)

Como cliente que já visitou o site nas últimas 12 horas, quero acessar diretamente o cardápio sem ver o splash screen novamente, para não perder tempo com uma tela que já vi recentemente.

**Why this priority**: Evita frustração do usuário em visitas repetidas no mesmo dia. O splash screen deve ser um diferencial periódico, não um obstáculo recorrente.

**Independent Test**: Pode ser testado acessando o site duas vezes no mesmo dia. O splash screen não deve aparecer na segunda visita.

**Acceptance Scenarios**:

1. **Given** que o usuário viu a splash screen há menos de 12 horas, **When** ele acessa a página inicial, **Then** o splash screen NÃO aparece e a página inicial é exibida imediatamente
2. **Given** que o usuário viu a splash screen há mais de 12 horas, **When** ele acessa a página inicial, **Then** o splash screen aparece novamente
3. **Given** que o usuário limpou os dados de navegação, **When** ele acessa a página inicial, **Then** o splash screen aparece como nova visita

---

### User Story 3 - Fallback em Dispositivos com Performance Ruim (Priority: P2)

Como cliente com dispositivo antigo ou lento, quero que o site seja funcional mesmo que não consiga reproduzir o vídeo da splash screen, para que minha experiência não seja prejudicada.

**Why this priority**: Inclusão digital. Nem todos os usuários têm dispositivos modernos. O fallback garante que a experiência não seja degradada para usuários com hardware limitado.

**Independent Test**: Pode ser testado simulando condições de baixa performance (throttling de CPU no DevTools) ou dispositivos com pouca memória.

**Acceptance Scenarios**:

1. **Given** que o dispositivo apresenta travamento ou baixa performance durante o carregamento, **When** o sistema detecta a condição, **Then** o splash screen é pulado automaticamente após timeout de segurança
2. **Given** que o vídeo não pode ser carregado (erro de rede ou arquivo corrompido), **When** o usuário acessa a página inicial, **Then** o sistema exibe o fundo de background com uma transição suave para a página inicial

## Edge Cases

- **Dispositivo sem suporte a vídeo HTML5**: O sistema deve detectar e pular para a página inicial
- **Usuário em modo de economia de dados**: A splash screen deve respeitar a preferência do usuário e ser pulada
- **Usuário com preferência de movimento reduzido**: Quando `prefers-reduced-motion` está ativo, a splash screen deve ser pulada automaticamente para respeitar acessibilidade WCAG 2.1
- **Múltiplas abas abertas**: O registro de visita deve ser consistente entre abas (usar localStorage)
- **Ciclo de reaparecimento**: A splash screen reaparece automaticamente a cada 12 horas, independente de deploys ou atualizações do site
- **Orientação de tela rotacionada**: O vídeo e o background devem adaptar-se a mudanças de orientação (portrait/landscape)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE exibir a splash screen quando o usuário acessa o site e a última exibição foi há mais de 12 horas, determinada pela comparação do timestamp armazenado no localStorage
- **FR-002**: O sistema DEVE reproduzir o vídeo `splash1.mp4` centralizado na tela durante a splash screen, sempre em modo mudo (muted) para garantir autoplay em todos os navegadores e dispositivos
- **FR-003**: O sistema DEVE aplicar um background ao fundo da splash screen para criar contraste visual com o vídeo
- **FR-004**: O sistema DEVE executar uma transição suave de desligamento (fade-out) ao final da splash screen antes de revelar a página inicial
- **FR-005**: O sistema DEVE implementar um mecanismo de timeout de segurança de 4 segundos para pular a splash screen caso o vídeo não carregue, trave ou o dispositivo apresente performance ruim
- **FR-006**: O sistema DEVE registrar no localStorage o timestamp da última exibição da splash screen, para controlar o ciclo de reaparecimento a cada 12 horas
- **FR-007**: O sistema DEVE garantir que a página inicial continue carregando em segundo plano durante a exibição da splash screen
- **FR-008**: O sistema DEVE permitir que o usuário toque/clique na tela para pular a splash screen antecipadamente
- **FR-009**: O sistema DEVE encerrar a splash screen e iniciar a transição de saída imediatamente quando o vídeo terminar sua reprodução natural

### Key Entities

- **SplashScreen**: Representa o estado da tela de apresentação (visível, oculta, carregando, pulada)
- **VisitRecord**: Registro da primeira visita do usuário, armazenado no localStorage com timestamp

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos usuários em primeira visita visualizam a splash screen pelo tempo completo do vídeo, até o máximo de 4 segundos (timeout de segurança)
- **SC-002**: 0% dos usuários que acessam o site dentro de 12 horas após ver a splash screen devem vê-la novamente
- **SC-003**: A transição de saída da splash screen deve ter duração entre 500ms e 1000ms, percebida como suave pelo usuário
- **SC-004**: Em dispositivos com performance classificada como "ruim" (simulação via throttling de 4x CPU), o splash screen deve ser pulado em até 4 segundos sem travamento perceptível
- **SC-005**: O tempo total de carga percebido (splash + página inicial) não deve exceder o tempo de carga da página inicial sem splash em mais de 500ms
- **SC-006**: 95% dos usuários que visualizam a splash screen a consideram "agradável" ou "neutra" em teste de usabilidade

## Assumptions

- O vídeo `splash1.mp4` está disponível no diretório `public/splash screen/` e é acessível via caminho relativo
- O formato MP4 é suportado pelos navegadores-alvo (Chrome, Safari, Firefox mobile)
- O localStorage está disponível e habilitado no navegador do usuário
- A página inicial tem componentes que beneficiam-se do tempo adicional de carregamento proporcionado pela splash screen
- O vídeo tem duração curta (recomendado: 3-5 segundos) para não prolongar excessivamente o tempo de entrada
- O background da splash screen é uma cor sólida ou gradiente que combina com a identidade visual da marca
- A experiência mobile é prioritária, já que o público-alvo principal acessa via smartphones

## Clarifications

### Session 2026-06-25

- **Q1**: O vídeo da splash screen deve ter áudio? Como lidar com restrições de autoplay dos browsers? → **A**: Vídeo sempre mudo (muted) para garantir autoplay em todos os dispositivos, conforme políticas modernas de browsers.
- **Q2**: Como a splash screen deve respeitar a preferência do usuário por movimento reduzido? → **A**: Quando `prefers-reduced-motion` está ativo, a splash screen é pulada automaticamente para respeitar acessibilidade WCAG 2.1 AA.
- **Q3**: Qual deve ser o tempo máximo de exibição da splash screen antes de ser pulada automaticamente? → **A**: Timeout de segurança de 4 segundos para pular a splash screen em caso de travamento ou vídeo não carregado.
- **Q4**: Como devemos tratar o reaparecimento da splash screen quando houver uma nova versão do site? → **A**: A splash screen reaparece automaticamente a cada 12 horas, controlado por timestamp no localStorage.
- **Q5**: O que acontece quando o vídeo termina antes do timeout? → **A**: A splash screen encerra imediatamente quando o vídeo termina (transição de saída inicia). O timeout de 4 segundos é apenas para casos de travamento ou vídeo não carregado.
