# Feature Specification: Dark Theme e Responsividade de Categorias

**Feature Branch**: `002-dark-theme-responsividade`

**Created**: 2026-06-08

**Status**: Draft

**Input**: User description: "Em responsividades maiores, as tags de categorias tem que ficar alinhadas no meio, caso sejam poucas, não na esquerda. No canto superior direito adicione um botão de dark theme e adicione um dark theme no projeto."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Centralizar Tags de Categorias em Telas Maiores (Priority: P1)

O cliente visualiza o cardápio em um dispositivo com tela grande (tablet/desktop) e observa que as tags de categorias estão centralizadas horizontalmente quando há poucas tags, em vez de alinhadas à esquerda.

**Why this priority**: Em telas maiores, alinhar tags à esquerda quando há poucas cria um desequilíbrio visual e desperdiça espaço. Centralizar melhora a estética e a experiência do usuário.

**Independent Test**: Pode ser testado ao redimensionar a janela para ≥ 640px (tablet) ou ≥ 1024px (desktop) e verificar se as tags ficam centralizadas quando há poucas categorias (ex.: ≤ 4 tags).

**Acceptance Scenarios**:

1. **Given** o cliente acessa o cardápio em uma tela de desktop, **When** a barra de categorias é exibida com poucas tags, **Then** as tags estão alinhadas no centro horizontalmente.
2. **Given** o cliente acessa o cardápio em uma tela mobile, **When** a barra de categorias é exibida, **Then** as tags continuam alinhadas à esquerda com scroll horizontal (comportamento atual).

---

### User Story 2 - Alternar entre Dark e Light Theme (Priority: P1)

O cliente clica no botão de dark theme no canto superior direito do header e a interface muda para o tema escuro, com cores invertidas apropriadas.

**Why this priority**: Dark theme é uma funcionalidade padrão de acessibilidade e conforto visual, especialmente em ambientes com pouca luz.

**Independent Test**: Pode ser testado ao clicar no botão de tema e verificar se todas as cores da interface (fundo, texto, cards, botões) são invertidas para o tema escuro de forma coerente.

**Acceptance Scenarios**:

1. **Given** o cliente visualiza o cardápio no tema claro, **When** clica no botão de dark theme no canto superior direito, **Then** a interface muda instantaneamente para o tema escuro.
2. **Given** o cliente está no tema escuro, **When** clica novamente no botão de tema, **Then** a interface retorna ao tema claro.
3. **Given** o cliente recarrega a página, **When** a página é carregada, **Then** o tema selecionado anteriormente é mantido.

---

### User Story 3 - Persistência do Tema entre Sessões (Priority: P2)

O tema selecionado pelo cliente é lembrado entre visitas ao cardápio, através do armazenamento local do navegador.

**Why this priority**: Evita frustração do usuário de ter que reativar o dark theme a cada visita. Melhora a experiência contínua.

**Independent Test**: Pode ser testado ao selecionar o dark theme, fechar a aba, reabrir o cardápio e verificar se o tema escuro ainda está ativo.

**Acceptance Scenarios**:

1. **Given** o cliente selecionou o tema escuro, **When** fecha o navegador e retorna ao cardápio, **Then** o tema escuro continua ativo.
2. **Given** o cliente nunca selecionou um tema, **When** acessa o cardápio pela primeira vez, **Then** o tema claro é exibido por padrão.

---

### Edge Cases

- O que acontece se o sistema operacional do usuário está em dark mode e o usuário acessa o site pela primeira vez? O site deve respeitar a preferência do sistema?
- Como o sistema lida com imagens de produtos em dark theme? As imagens precisam de ajuste de contraste ou ficam inalteradas?
- O que acontece com o skeleton loader durante a transição de tema? O skeleton deve adaptar suas cores ao tema ativo.
- Como o botão de tema se comporta em telas muito pequenas (340px)? O botão não deve sobrepor o título ou quebrar o layout.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Em telas com largura ≥ 640px (tablet), as tags de categorias devem ser centralizadas horizontalmente quando há poucas tags (≤ 4 tags visíveis sem scroll).
- **FR-002**: Em telas com largura ≥ 1024px (desktop), as tags de categorias devem ser centralizadas horizontalmente quando há poucas tags.
- **FR-003**: Em telas com largura < 640px (mobile), as tags de categorias devem manter o comportamento atual (alinhadas à esquerda com scroll horizontal).
- **FR-004**: Deve haver um botão de alternância de tema (dark/light) no canto superior direito do header, visível em todas as resoluções.
- **FR-005**: O botão de tema deve ter um ícone intuitivo (ex.: sol para claro, lua para escuro) e alternar entre os estados ao ser clicado.
- **FR-006**: O tema escuro deve alterar as cores de fundo, texto, cards, bordas, botões e ícones de forma coerente e com contraste adequado (WCAG 2.1 AA).
- **FR-007**: O tema selecionado deve ser persistido em `localStorage` para manter a preferência entre sessões.
- **FR-008**: O tema padrão ao carregar pela primeira vez deve ser detectado a partir da preferência do sistema operacional (`prefers-color-scheme`). Se o usuário nunca selecionou manualmente, o site respeita a configuração do OS (claro ou escuro).
- **FR-009**: A transição entre temas deve ser suave (transição CSS de ≤ 300ms) para evitar mudanças bruscas na interface.

### Key Entities

- **Tema**: estado visual da aplicação (claro ou escuro), com propriedades de cores associadas.
- **Preferência de Tema**: escolha do usuário armazenada localmente.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em 95% dos testes de responsividade em viewports ≥ 640px, as tags de categorias estão centralizadas quando há ≤ 4 tags.
- **SC-002**: O botão de tema está visível e acessível em todas as resoluções de tela (340px a 1920px).
- **SC-003**: A alternância de tema ocorre em menos de 300ms, sem flickering ou delays perceptíveis.
- **SC-004**: O contraste entre texto e fundo em ambos os temas (claro e escuro) atende WCAG 2.1 AA (4.5:1).
- **SC-005**: A preferência de tema é mantida após recarregar a página em 100% dos testes.
- **SC-006**: O cliente consegue alternar o tema com no máximo 1 toque/clique.

## Assumptions

- O tema escuro será implementado via variáveis CSS (CSS custom properties) com classes `dark` no elemento raiz (`html` ou `body`), permitindo fácil alternância.
- O botão de tema será posicionado no header, ao lado do ícone de menu ou no canto superior direito, sem interferir na imagem de perfil do estabelecimento.
- A detecção da preferência do sistema operacional (`prefers-color-scheme`) será considerada apenas se o usuário nunca tiver selecionado manualmente um tema.
- Todas as cores do tema serão definidas em um arquivo central de tema (theme.css) para facilitar manutenção.
- A acessibilidade mínima exigida pela Constituição (alt em imagens, ARIA, contraste) será aplicada também ao botão de tema.
