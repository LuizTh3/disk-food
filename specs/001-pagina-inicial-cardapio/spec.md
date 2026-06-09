# Feature Specification: Página Inicial do Cardápio

**Feature Branch**: `001-pagina-inicial-cardapio`

**Created**: 2026-06-08

**Status**: Draft

**Input**: User description: "Criação da página inicial do cardápio, onde terá o header com os itens: Imagem de perfil do estelecimento, Título, Subtítulo, informações de funcionamento da loja(expandidas através de um modal). No canto superior esquerdo do header terá o menu lateral que ficará na esquerda e será expandido através de um icon hambuguer. Logo abaixo do header terá uma seção que ficará as opções de categorias, dispostas através de tags(Sorvetes, Picolés ...).Abaixo das categorias irá ter os Itens que podem ser adicionados ao carrinho. No item terá a opção de apertar no + ou -(caso a quantidade adicionada seja seja >=1). O carrinho seria um ícone flutuante no canto inferior direito da tela que acompanhá a rolagem e aumentará a quantidade de itens selecionados com base no que foi adicionado no carrinho(icon do carrinho e logo abaixo a quantidade de itens em int). Cada Vez que uma categoria for selecionada a tela rolar até a seção da categoria selecionada, nos itens. A estrutura será: Categoria(título) -> Itens abaixo. As seções dos itens serão separadas por categorias. O projeto deve ter um design bonito e elegante, com padrões de cores(principais, secundárias...) que podem ser modificadas e modificar as cores de fundo do menu lateral e etc. Deve haver responsividade para Mobile, Tablet e desktop com largura mínima de 340px. Implemente apenas o que foi pedido, não crie a tela do carrinho e adicione apenas a opções cardápio no menu lateral(início)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar Header e Informações do Estabelecimento (Priority: P1)

O cliente final acessa a página inicial do cardápio e visualiza o header do estabelecimento, podendo expandir as informações de funcionamento da loja.

**Why this priority**: O header é o primeiro ponto de contato do cliente com o estabelecimento e estabelece a identidade visual da marca.

**Independent Test**: Pode ser testado ao abrir a página inicial e verificar a presença de imagem de perfil, título, subtítulo e a funcionalidade de expandir informações de funcionamento.

**Acceptance Scenarios**:

1. **Given** o cliente acessou a página inicial do cardápio, **When** a página carrega, **Then** o header exibe a imagem de perfil do estabelecimento, o título e o subtítulo.
2. **Given** o cliente visualiza o header, **When** toca nas informações de funcionamento, **Then** um modal se expande exibindo os detalhes de funcionamento da loja.

---

### User Story 2 - Navegar por Categorias e Visualizar Itens (Priority: P1)

O cliente navega pelas categorias do cardápio e visualiza os itens agrupados por categoria, com rolagem automática ao selecionar uma tag.

**Why this priority**: A navegação por categorias é essencial para que o cliente encontre produtos de forma rápida e intuitiva.

**Independent Test**: Pode ser testado ao tocar em uma tag de categoria e verificar se a tela rola até a seção correspondente com os itens corretos agrupados abaixo do título da categoria.

**Acceptance Scenarios**:

1. **Given** o cliente está na página inicial, **When** visualiza a seção de categorias, **Then** as tags das categorias (ex.: Sorvetes, Picolés) são exibidas horizontalmente abaixo do header.
2. **Given** o cliente toca em uma tag de categoria, **When** a ação é realizada, **Then** a página rola suavemente até a seção dos itens daquela categoria.
3. **Given** o cliente rola a página manualmente, **When** passa por uma categoria, **Then** os itens estão agrupados abaixo do título da categoria correspondente e a tag da categoria ativa é destacada na barra de categorias.

---

### User Story 3 - Adicionar e Remover Itens do Carrinho (Priority: P1)

O cliente adiciona e remove quantidades de itens do cardápio, e o total de itens selecionados reflete imediatamente no ícone flutuante do carrinho.

**Why this priority**: A capacidade de montar o pedido diretamente no cardápio é o núcleo da funcionalidade de pedido online.

**Independent Test**: Pode ser testado ao tocar em "+" e "-" nos itens e verificar se o ícone flutuante no canto inferior direito atualiza a quantidade total de itens em tempo real.

**Acceptance Scenarios**:

1. **Given** o cliente visualiza um item do cardápio, **When** toca no botão "+", **Then** a quantidade daquele item aumenta em 1 e o contador do carrinho flutuante é atualizado.
2. **Given** o cliente já adicionou pelo menos 1 unidade de um item, **When** toca no botão "-", **Then** a quantidade daquele item diminui em 1 e o contador do carrinho flutuante é atualizado.
3. **Given** a quantidade de um item é 0, **When** o cliente visualiza o item, **Then** o botão "-" não é exibido.

---

### User Story 4 - Acessar Menu Lateral (Priority: P2)

O cliente acessa o menu lateral através do ícone hambúrguer para navegar à opção "Início / Cardápio".

**Why this priority**: O menu lateral é um padrão de navegação mobile, mas nesta feature possui apenas uma opção, sendo de prioridade secundária.

**Independent Test**: Pode ser testado ao tocar no ícone hambúrguer e verificar se o menu lateral expande da esquerda contendo a opção "Início / Cardápio".

**Acceptance Scenarios**:

1. **Given** o cliente visualiza o header, **When** toca no ícone hambúrguer no canto superior esquerdo, **Then** o menu lateral desliza da esquerda para a direita.
2. **Given** o menu lateral está expandido, **When** o cliente visualiza as opções, **Then** apenas a opção "Início / Cardápio" é exibida.
3. **Given** o menu lateral está expandido, **When** o cliente toca fora do menu ou em um botão de fechar, **Then** o menu recolhe suavemente.

---

### Edge Cases

- O que acontece quando não há itens cadastrados em uma categoria? Categorias sem itens são ocultadas; suas tags não aparecem na barra de categorias.
- Como o sistema lida com falha ao carregar a imagem de perfil do estabelecimento? Deve exibir um placeholder padrão.
- Qual o comportamento do carrinho flutuante quando a quantidade total de itens é 0? O ícone é oculto quando não há itens; aparece apenas ao adicionar o primeiro item.
- Como o sistema se comporta se o usuário redimensionar a janela no desktop durante a navegação? O layout deve se adaptar sem perda de funcionalidade.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O header deve exibir a imagem de perfil do estabelecimento, o título e o subtítulo.
- **FR-002**: O header deve permitir a expansão de informações de funcionamento da loja através de um modal ao tocar na área correspondente.
- **FR-003**: O menu lateral deve ser acessível por um ícone hambúrguer no canto superior esquerdo do header e deve expandir da esquerda para a direita.
- **FR-004**: O menu lateral deve conter apenas a opção "Início / Cardápio" nesta feature.
- **FR-005**: A seção de categorias deve exibir tags clicáveis (ex.: Sorvetes, Picolés) abaixo do header.
- **FR-006**: Ao selecionar uma tag de categoria, a tela deve rolar suavemente até a seção correspondente dos itens.
- **FR-007**: Os itens devem ser agrupados por categoria, com o título da categoria seguido dos itens abaixo.
- **FR-008**: Cada item deve exibir botões de adicionar (+) e remover (-) quantidade.
- **FR-009**: O botão de remover (-) só deve ser exibido quando a quantidade adicionada do item for maior ou igual a 1.
- **FR-010**: O carrinho deve ser representado por um ícone flutuante no canto inferior direito da tela, acompanhando a rolagem da página. O ícone é visível apenas quando houver pelo menos 1 item selecionado.
- **FR-011**: O ícone do carrinho flutuante deve exibir a quantidade total de itens adicionados em formato numérico inteiro.
- **FR-012**: O design deve ser responsivo, adaptando-se a mobile, tablet e desktop com largura mínima de 340px.
- **FR-013**: O sistema deve permitir a customização de cores principais, secundárias e de fundo do menu lateral através de variáveis no código-fonte (tema hardcoded).

### Key Entities *(include if feature involves data)*

- **Estabelecimento**: representa o negócio, com atributos como nome, subtítulo, imagem de perfil e informações de funcionamento.
- **Categoria**: agrupamento de itens do cardápio (ex.: Sorvetes, Picolés).
- **ItemCardapio**: produto disponível para pedido, com nome, descrição, preço e imagem.
- **Carrinho**: conjunto de itens selecionados com suas respectivas quantidades.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O cliente consegue visualizar o header e acessar as informações de funcionamento em até 2 toques.
- **SC-002**: O cliente consegue navegar entre categorias e localizar itens em menos de 10 segundos.
- **SC-003**: 95% dos testes de responsividade passam em viewports de 340px a 1920px de largura.
- **SC-004**: A adição e remoção de itens no carrinho refletem imediatamente na contagem do ícone flutuante, com latência percebida menor que 200ms.
- **SC-005**: O menu lateral expande e colapsa em menos de 300ms.
- **SC-006**: O cliente consegue adicionar itens ao carrinho com no máximo 3 toques por item.

## Clarifications

### Session 2026-06-08

- Q: O carrinho deve persistir entre recarregamentos de página? → A: Sim, persistir em `localStorage` — itens se mantêm entre recarregamentos e sessões do mesmo navegador (Opção A).
- Q: Como lidar com estados de carregamento e categorias sem itens? → A: Exibir skeleton loaders durante o carregamento e ocultar categorias vazias (tags de categorias sem itens não aparecem) (Opção A).
- Q: Qual o comportamento do carrinho flutuante quando a quantidade total de itens é 0? → A: O ícone do carrinho flutuante é oculto quando a quantidade total de itens é 0; aparece apenas após adicionar o primeiro item (Opção B).
- Q: A tag da categoria deve ser destacada durante a rolagem manual? → A: Sim, destacar a tag da categoria ativa conforme o usuário rola manualmente pela página (Opção A).

## Assumptions

- O cliente final acessa o cardápio via navegador móvel com conexão estável.
- Os dados do cardápio (estabelecimento, categorias, itens) são fornecidos por mock ou API já existente.
- A customização de cores é feita no código-fonte (variáveis CSS/tema hardcoded), exigindo manutenção caso seja necessário alterar as cores.
- Não será criada uma tela de detalhes do carrinho nesta feature (conforme escopo reduzido pelo solicitante).
- A opção do menu lateral será apenas "Início / Cardápio" nesta feature.
- A acessibilidade mínima exigida pela Constituição (alt em imagens, ARIA, contraste) será aplicada a todos os elementos interativos.
