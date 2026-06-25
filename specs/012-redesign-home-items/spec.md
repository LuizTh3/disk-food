# Feature Specification: Redesign dos Itens na Tela Principal

**Feature Branch**: `012-redesign-home-items`

**Created**: 2026-06-25

**Status**: Draft

**Input**: User description: "refactor: Modifica design de itens na tela principal. O design dos itens da página inicial irá mudar da seguinte forma: Ainda será ordenado pela categoria, porém o design dos produtos será em formato de lista horizontal. Ao lado esquerdo, ordenados de forma vertical, terá o título, descrição (poucos caracteres da descrição) e valor. Ao lado direito, ao lado dos itens verticais ficará a imagem do produto em um elemento quadrado com border-radius. Ex.: iFood. Seguirá com os mesmos comportamentos, é apenas mudança visual."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar cardápio com novo layout de itens (Priority: P1)

Como cliente, ao acessar a página inicial do cardápio, quero ver os produtos organizados por categoria em um formato de lista horizontal, com imagem à direita e informações à esquerda, para visualizar rapidamente as opções disponíveis de forma mais moderna e padronizada.

**Why this priority**: É a única mudança proposta. O redesign visual do cardápio impacta diretamente a experiência principal do produto. Não há outras funcionalidades novas — apenas alteração estética.

**Independent Test**: Pode ser testado carregando a página inicial e verificando que todos os produtos aparecem no novo formato horizontal com imagem à direita e dados à esquerda.

**Acceptance Scenarios**:

1. **Given** que o cliente está na página inicial do cardápio, **When** a lista de produtos de uma categoria é exibida, **Then** cada produto aparece como um card horizontal.

2. **Given** um card de produto horizontal, **When** o cliente visualiza o card, **Then** o lado esquerdo contém, de cima para baixo: o título do produto, uma descrição truncada (poucos caracteres) e o preço.

3. **Given** um card de produto horizontal, **When** o cliente visualiza o card, **Then** o lado direito contém a imagem do produto em formato quadrado com border-radius.

4. **Given** um produto sem imagem, **When** o card é renderizado, **Then** um placeholder é exibido no lugar da imagem (mantendo o layout quadrado).

5. **Given** que o cliente interage com os cards, **When** ele clica/toca em um produto, **Then** o comportamento existente (abrir modal de detalhes ou adicionar ao carrinho) permanece inalterado.

6. **Given** um produto com descrição longa, **When** o card é renderizado, **Then** a descrição é truncada para poucas linhas (ex.: 2 linhas máx) para não quebrar o layout horizontal.

### Edge Cases

- Produtos sem imagem devem exibir placeholder quadrado com fallback visual (ícone ou iniciais).
- Descrições muito longas devem ser truncadas com ellipsis para não deformar o card.
- Produtos com preço zero ou não definido devem exibir "Sob consulta" ou similar, mantendo o layout.
- Em telas muito estreitas (mobile), o card deve se adaptar mantendo a proporção — imagem pode reduzir de tamanho mas permanece quadrada.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cada produto na página inicial deve ser renderizado como um card horizontal com duas áreas: conteúdo textual à esquerda e imagem à direita.
- **FR-002**: O conteúdo textual à esquerda deve conter, empilhados verticalmente: o nome do produto (título), um resumo da descrição (truncado) e o preço formatado.
- **FR-003**: A imagem do produto à direita deve ser exibida em formato quadrado com bordas arredondadas (border-radius).
- **FR-004**: Produtos sem imagem devem exibir um placeholder quadrado no lugar da imagem.
- **FR-005**: A descrição do produto deve ser truncada após 2 linhas com indicador visual de texto cortado (ellipsis).
- **FR-006**: A ordenação dos produtos continua sendo por categoria, sem alteração no agrupamento ou ordem atual.
- **FR-007**: Todos os comportamentos interativos existentes (clique para detalhes, adicionar ao carrinho, controle de quantidade) devem ser preservados sem qualquer alteração.

### Key Entities *(include if feature involves data)*

- **ItemCardapio**: Representa um produto do cardápio. O redesign afeta apenas a apresentação visual deste item. Os atributos utilizados são: `nome`, `descricao`, `preco`, `imagem`. Nenhuma alteração na estrutura de dados.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Todos os produtos na página inicial são exibidos no novo formato horizontal, sem breaking changes no layout geral (cabeçalho, categorias, carrinho flutuante).
- **SC-002**: A interação de clique/toque em qualquer produto continua funcionando exatamente como antes (mesmo modal, mesma ação de carrinho).
- **SC-003**: Produtos sem imagem exibem placeholder visual consistente, sem quebras de layout.
- **SC-004**: Descrições longas são truncadas corretamente sem ultrapassar os limites do card.
- **SC-005**: O layout permanece responsivo em dispositivos móveis e desktop.

## Assumptions

- O layout horizontal seguirá o padrão iFood como referência visual, com imagem à direita e informações à esquerda.
- Os comportamentos de clique (modal de detalhes, adição ao carrinho, controle de quantidade) permanecem os mesmos — nenhuma refatoração de estado ou lógica é necessária.
- O componente atual de listagem de produtos (`CategorySection`) será modificado, não substituído.
- Produtos sem imagem continuarão usando o mecanismo de fallback existente (placeholder).
- Mobile-first continua sendo a diretriz (Constitution I).
- Não há necessidade de alterações no painel administrativo — apenas a exibição pública é afetada.
