# Feature Specification: Variações de Produto e Comportamento por Tipo de Pedido no Admin

**Feature Branch**: `[007-produto-variacoes-admin-tipo]`

**Created**: 2026-06-21

**Status**: Draft

**Input**: User description: "feat: Cria comportamento para pedidos e ajusta fluxo de pedidos em admin.

Ao selecionar um pedido que tem variações, antes de adicioná-lo ao carrinho deve abrir um modal pedindo para selecionar a quantidade que o cliente deseja. Ao apertar no pedido também deve ser possível visualizar as variações e a descrição do pedido, tipo no ifood. Além disso, o comportamento em /admin deve ser baseada no tipo de pedido(retirada ou entrega), ao selecionar um pedido do tipo retirada não deve enviar uma mensagem de "Saiu para a entrega", por ex. Deve ser modelado com base no tipo de pedido. Pedido retirada também não tem frete, então não deve mostrar esse campo para retirada."

## Clarifications

### Session 2026-06-21

- **Q1**: O que acontece quando um produto tem variações mas o cliente clica diretamente no botão "+" do card? → **A**: Se o produto tem variações, qualquer interação (clique no card ou no botão "+") deve abrir o modal de seleção de variação. Só é possível adicionar ao carrinho após selecionar uma variação.
- **Q2**: Como as variações são armazenadas no carrinho? → **A**: Cada variação é tratada como um item independente no carrinho. O `itemId` no carrinho passa a ser uma combinação `produtoId_variacaoIndex` para identificar unicamente cada variação.
- **Q3**: O modal de detalhes do produto (tipo iFood) substitui o card atual ou é um complemento? → **A**: O card atual continua existindo na lista. Ao clicar no card (foto, nome ou descrição), abre um modal de detalhes expandido com foto maior, descrição completa e variações. O botão "+" no card também abre o modal se houver variações.
- **Q4**: Se o cliente adicionar a mesma variação de um produto ao carrinho duas vezes, o sistema deve criar um novo item ou somar a quantidade no item existente? → **A**: O sistema deve somar a quantidade no item existente do carrinho quando a mesma variação do mesmo produto é adicionada novamente.
- **Q5**: Para produtos sem variações, ao clicar na foto ou nome do produto, deve abrir o modal de detalhes ou manter o comportamento atual? → **A**: Todos os produtos (com ou sem variações) devem abrir o modal de detalhes ao clicar na foto ou nome. Produtos sem variações exibem apenas descrição completa, preço e seletor de quantidade no modal. O botão '+' no card continua adicionando diretamente ao carrinho com quantidade 1 para produtos sem variações.
- **Q6**: No painel admin, ao visualizar os itens de um pedido, o nome da variação deve ser exibido junto ao nome do produto? → **A**: Sim. O admin deve ver o nome da variação concatenado ao nome do produto (ex: "Refrigerante - 2L") para identificar corretamente o item a ser preparado.
- **Q7**: Ao finalizar um pedido (status 'Retirado' ou 'Entregue'), o sistema deve enviar mensagem de confirmação via WhatsApp? → **A**: Não. Apenas os status intermediários ('Pronto para retirada' e 'Saiu para entrega') abrem o WhatsApp do cliente. Os status finais ('Retirado', 'Entregue') não disparam mensagem.
- **Q8**: Quando um produto possui variações cadastradas, o preço base do produto deve ser ignorado ou tratado como opção padrão? → **A**: O preço base é tratado como uma variação implícita/padrão. O cliente pode escolher entre o preço base ou qualquer uma das variações cadastradas.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Seleção de Variações no Carrinho (Priority: P1)

Um cliente que deseja adicionar um produto com variações ao carrinho deve poder visualizar as opções disponíveis e selecionar a quantidade desejada antes de confirmar.

**Why this priority**: Sem seleção de variações, o sistema não consegue vender produtos que possuem múltiplos tamanhos/volumes (ex: pizza média/grande, refrigerante 300ml/2L), limitando drasticamente o cardápio.

**Independent Test**: Pode ser testado isoladamente verificando se produtos com variações abrem o modal e se produtos sem variações continuam adicionando diretamente ao carrinho.

**Acceptance Scenarios**:

1. **Given** um produto com variações é exibido no cardápio, **When** o cliente clica no produto (foto, nome ou botão "+"), **Then** um modal de seleção abre com a foto do produto, descrição, preço base selecionado por padrão, lista de variações com preços e um seletor de quantidade
2. **Given** o modal de variações está aberto, **When** o cliente mantém o preço base selecionado e define a quantidade, **Then** ao clicar "Adicionar", o item é adicionado ao carrinho com o preço base e quantidade correta
3. **Given** o modal de variações está aberto, **When** o cliente seleciona uma variação diferente do preço base e define a quantidade, **Then** ao clicar "Adicionar", o item é adicionado ao carrinho com a variação e quantidade corretas
4. **Given** um produto sem variações é exibido no cardápio, **When** o cliente clica no botão "+", **Then** o item é adicionado diretamente ao carrinho sem abrir modal (comportamento atual)

---

### User Story 2 — Modal de Detalhes do Produto (Priority: P1)

Um cliente deve poder visualizar os detalhes completos de um produto, incluindo foto ampliada, descrição completa e variações disponíveis, em uma interface similar ao iFood.

**Why this priority**: O cliente precisa de informações completas antes de decidir a compra. A descrição truncada no card não é suficiente para produtos complexos.

**Independent Test**: Pode ser testado verificando se o modal abre com todos os dados corretos ao clicar em qualquer produto.

**Acceptance Scenarios**:

1. **Given** o cliente está navegando no cardápio, **When** clica em um produto (foto ou nome), **Then** um modal de detalhes abre com foto ampliada, nome, descrição completa, lista de variações (se houver) e preços
2. **Given** o modal de detalhes está aberto para um produto com variações, **When** o cliente visualiza as informações, **Then** cada variação exibe: quantidade (ex: "500ml"), unidade, preço
3. **Given** o modal de detalhes está aberto, **When** o cliente seleciona uma variação, **Then** o preço total é atualizado automaticamente conforme a quantidade selecionada
4. **Given** o modal de detalhes está aberto, **When** o cliente clica em "Adicionar ao carrinho", **Then** o modal fecha e o item é adicionado ao carrinho
5. **Given** o modal de detalhes está aberto, **When** o cliente clica em "Fechar" ou fora do modal, **Then** o modal fecha sem adicionar nada ao carrinho

---

### User Story 3 — Comportamento do Admin para Pedidos Retirada (Priority: P1)

Um administrador que gerencia um pedido do tipo retirada deve visualizar e interagir com o pedido de forma adaptada, sem campos ou ações relacionadas a entrega.

**Why this priority**: Pedidos retirada representam uma modalidade diferente de atendimento. Mostrar campos de frete ou enviar mensagens de "saiu para entrega" para retirada gera confusão operacional.

**Independent Test**: Pode ser testado criando um pedido de retirada e verificando se o painel admin exibe as informações corretas sem referências a entrega.

**Acceptance Scenarios**:

1. **Given** o administrador visualiza um pedido do tipo retirada na lista `/admin/pedidos`, **When** o pedido é exibido, **Then** a modalidade "Retirada" é visível no card resumido
2. **Given** o administrador expande um pedido de retirada, **When** o modal de detalhes abre, **Then** o campo "Frete" não é exibido; o total mostra apenas o subtotal
3. **Given** um pedido de retirada está com status "Aguardando", **When** o administrador clica em "Receber pedido", **Then** o status muda diretamente para "Em preparo" sem solicitar valor de frete
4. **Given** um pedido de retirada está com status "Em preparo", **When** o administrador clica em "Pronto para retirada", **Then** o status muda para "Pronto para retirada" e o WhatsApp do cliente é aberto com mensagem "Seu pedido está pronto para retirada"
5. **Given** um pedido de retirada está com status "Pronto para retirada", **When** o administrador clica em "Finalizar retirada", **Then** o status muda para "Retirado"

---

### User Story 4 — Comportamento do Admin para Pedidos Entrega (Priority: P1)

Um administrador que gerencia um pedido do tipo entrega deve continuar visualizando e interagindo com o pedido conforme o fluxo existente, incluindo definição de frete e notificação de entrega.

**Why this priority**: A modalidade entrega continua sendo o fluxo principal do sistema e deve permanecer funcional sem regressões.

**Independent Test**: Pode ser testado criando um pedido de entrega e verificando se o fluxo completo (frete, saiu para entrega, finalizar) funciona.

**Acceptance Scenarios**:

1. **Given** o administrador visualiza um pedido do tipo entrega na lista `/admin/pedidos`, **When** o pedido é exibido, **Then** a modalidade "Entrega" é visível no card resumido
2. **Given** o administrador expande um pedido de entrega, **When** o modal de detalhes abre, **Then** o campo "Frete" é exibido (zero por padrão, mas editável ao aceitar)
3. **Given** um pedido de entrega está com status "Em preparo", **When** o administrador clica em "Enviar para entrega", **Then** o status muda para "Saiu para entrega" e o WhatsApp do cliente é aberto com mensagem "Seu pedido saiu para entrega"
4. **Given** um pedido de entrega está com status "Saiu para entrega", **When** o administrador clica em "Finalizar entrega", **Then** o status muda para "Entregue"

---

### Edge Cases

- What happens when um produto tem variações mas o admin não cadastrou nenhuma? → O produto deve ser tratado como sem variações, adicionando diretamente ao carrinho com o preço único
- What happens when o cliente seleciona uma variação e depois volta para trocar? → O cliente pode remover o item do carrinho e adicionar novamente com outra variação
- What happens when o cliente mantém o preço base selecionado no modal de variações? → O item é adicionado ao carrinho com o preço base do produto, sem nome de variação
- What happens when o estoque de uma variação acaba? → Fora do escopo desta feature; o admin controla disponibilidade no nível do produto
- What happens when o administrador tenta aceitar um pedido de retirada com frete preenchido no Firestore? → O sistema ignora o valor de frete e não exibe o campo
- What happens when o cliente envia um pedido de retirada e depois o admin muda o tipo? → O tipo de pedido não pode ser alterado após criação; o admin trabalha com o tipo original
- What happens when o modal de variações é aberto em um dispositivo móvel com tela pequena? → O modal deve ser responsivo, ocupando a tela inteira em mobile e centralizado em desktop

## Requirements *(mandatory)*

### Functional Requirements

#### Variações de Produto (Cliente)

- **FR-001**: O sistema DEVE detectar se um produto possui variações (`temVariacoes === true` e `variacoes.length > 0`)
- **FR-002**: Ao clicar em um produto com variações (foto, nome ou botão "+"), o sistema DEVE abrir um modal de detalhes que exibe o preço base como opção padrão, além da lista de variações disponíveis
- **FR-003**: O modal de variações DEVE exibir: foto do produto, nome, descrição completa, preço base como opção padrão, lista de variações com quantidade, unidade e preço, seletor de quantidade, botão "Adicionar ao carrinho"
- **FR-004**: Cada variação no modal DEVE ser selecionável (radio button ou card clicável) com destaque visual quando selecionada; o preço base DEVE estar selecionado por padrão quando o modal abre
- **FR-005**: O cliente DEVE poder adicionar o produto ao carrinho mantendo o preço base (opção padrão) ou após selecionar uma variação diferente; o sistema NÃO DEVE bloquear a adição quando apenas o preço base está selecionado
- **FR-006**: O preço exibido no modal DEVE ser atualizado dinamicamente conforme a variação (ou preço base) e quantidade selecionadas
- **FR-007**: Ao clicar na foto ou no nome de qualquer produto (com ou sem variações), o sistema DEVE abrir o modal de detalhes. Para produtos sem variações, o modal exibe foto ampliada, descrição completa, preço e seletor de quantidade
- **FR-007-A**: O botão "+" no card de produtos sem variações DEVE continuar adicionando diretamente ao carrinho com quantidade 1, sem abrir modal
- **FR-008**: Ao adicionar uma variação ao carrinho, o sistema DEVE armazenar: produtoId, nome da variação, quantidade selecionada, preço unitário da variação, preço total
- **FR-008-A**: Se a mesma variação do mesmo produto já existir no carrinho, o sistema DEVE somar a nova quantidade à quantidade existente em vez de criar um item separado

#### Comportamento Admin por Tipo de Pedido

- **FR-009**: A tela `/admin/pedidos` DEVE exibir a modalidade do pedido ("Entrega" ou "Retirada") no card resumido
- **FR-010**: No modal de detalhes de um pedido de retirada, o sistema NÃO DEVE exibir o campo "Frete" nem o valor de taxa de entrega
- **FR-011**: No modal de detalhes de um pedido de entrega, o sistema DEVE exibir o campo "Frete" e permitir sua edição ao aceitar o pedido
- **FR-012**: Ao aceitar um pedido de retirada (status "Aguardando" → "Em preparo"), o sistema NÃO DEVE solicitar valor de frete
- **FR-013**: Ao aceitar um pedido de entrega (status "Aguardando" → "Em preparo"), o sistema DEVE solicitar o valor do frete (opcional, zero = grátis)
- **FR-014**: Para pedidos de retirada, o botão de transição "Em preparo" → próximo status DEVE ser rotulado "Pronto para retirada"
- **FR-015**: Para pedidos de entrega, o botão de transição "Em preparo" → próximo status DEVE ser rotulado "Enviar para entrega"
- **FR-016**: Ao clicar "Pronto para retirada", o sistema DEVE abrir o WhatsApp do cliente com mensagem "Seu pedido está pronto para retirada"
- **FR-017**: Ao clicar "Enviar para entrega", o sistema DEVE abrir o WhatsApp do cliente com mensagem "Seu pedido saiu para entrega"
- **FR-018**: Para pedidos de retirada, o botão de finalização DEVE ser rotulado "Finalizar retirada" e o status resultante DEVE ser "Retirado"
- **FR-019**: Para pedidos de entrega, o botão de finalização DEVE ser rotulado "Finalizar entrega" e o status resultante DEVE ser "Entregue"
- **FR-020**: No modal de detalhes de um pedido, o sistema DEVE exibir o nome da variação concatenado ao nome do produto para cada item que possuir variação (ex: "Produto - Variação")
- **FR-021**: Os status finais "Retirado" e "Entregue" NÃO DEVEM abrir o WhatsApp do cliente; apenas os status intermediários "Pronto para retirada" e "Saiu para entrega" disparam mensagem

### Key Entities *(include if feature involves data)*

- **ItemCardapio** (atualizado): Representa um produto no cardápio. Atributos atualizados: agora pode conter `temVariacoes: boolean` e `variacoes: Variacao[]` (já existentes nos tipos admin)
- **ItemCarrinho** (atualizado): Representa um item no carrinho. Atributos atualizados: `itemId` pode conter sufixo de variação (ex: `"prod123_0"`); adicionar `nomeVariacao?: string`, `precoUnitario?: number`
- **Pedido** (sem alterações na estrutura, apenas no comportamento de exibição no admin)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um cliente deve conseguir selecionar uma variação e adicionar ao carrinho em menos de 15 segundos
- **SC-002**: 100% dos produtos com variações devem abrir o modal de seleção ao clicar
- **SC-003**: Produtos sem variações não devem ter seu tempo de adição ao carrinho aumentado (deve permanecer em menos de 2 segundos)
- **SC-004**: O administrador deve conseguir identificar o tipo de pedido (entrega/retirada) em menos de 1 segundo na lista de pedidos
- **SC-005**: O tempo para aceitar um pedido de retirada deve ser menor que o de entrega (sem etapa de frete)
- **SC-006**: Nenhum pedido de retirada deve exibir o campo "Frete" no painel admin
- **SC-007**: A taxa de conversão de produtos com variações não deve diminuir com a adição do modal de seleção

## Assumptions

- A estrutura de `Variacao` já existe nos tipos do painel admin (`Produto.variacoes`) e será reutilizada/replicada para o cardápio público
- O carrinho atual usa `itemId` como identificador único; variações serão diferenciadas por sufixo no ID (ex: `produtoId_variacaoIndex`)
- O tipo de pedido (entrega/retirada) é definido pelo cliente no momento da finalização e não pode ser alterado pelo admin
- As mensagens de WhatsApp para retirada e entrega são pré-moldadas e não editáveis pelo admin (apenas o template "Entrar em contato" é editável)
- O modal de detalhes do produto será reutilizado tanto para visualização de detalhes quanto para seleção de variações, unificando a experiência
- A interface do modal segue o padrão iFood: foto grande no topo, informações no meio, ações na parte inferior fixa
