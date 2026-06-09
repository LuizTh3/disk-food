# Feature Specification: Modal de Finalização de Pedido

**Feature Branch**: `003-modal-finalizacao-pedido`

**Created**: 2026-06-08

**Status**: Draft

**Input**: User description: "Modal de Finalização de Pedido com formulário de dados, opções de retirada/delivery e integração WhatsApp"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Abrir Modal e Revisar Itens (Priority: P1)

O cliente clica no botão do carrinho flutuante e o modal de finalização de pedido se abre, exibindo os itens selecionados com controles de quantidade e o subtotal.

**Why this priority**: A revisão dos itens é o primeiro passo essencial para confirmar o pedido antes de fornecer os dados.

**Independent Test**: Pode ser testado ao clicar no carrinho e verificar se o modal abre com todos os itens, quantidades e subtotal corretos.

**Acceptance Scenarios**:

1. **Given** o cliente adicionou itens ao carrinho, **When** clica no botão do carrinho flutuante, **Then** o modal de finalização se abre com layout full-screen em mobile e centralizado (max-w-lg) em desktop.
2. **Given** o modal está aberto, **When** o cliente visualiza a seção de itens, **Then** cada item exibe: quantidade, nome, valor unitário × quantidade, e controles de aumentar/diminuir.
3. **Given** o cliente diminui a quantidade de um item para 0, **When** a ação é realizada, **Then** o item é removido automaticamente do carrinho e da lista.

---

### User Story 2 - Selecionar Tipo de Pedido e Preencher Dados (Priority: P1)

O cliente seleciona entre "Retirada" e "Delivery" e preenche os dados obrigatórios conforme o tipo de pedido escolhido.

**Why this priority**: A coleta de dados de entrega/contato é obrigatória para o envio do pedido via WhatsApp.

**Independent Test**: Pode ser testado ao selecionar "Retirada" e verificar a exibição do endereço + input de contato; ou ao selecionar "Delivery" e verificar os campos de endereço, ponto de referência, contato e pagamento.

**Acceptance Scenarios**:

1. **Given** o modal está aberto, **When** o cliente seleciona "Retirada", **Then** o endereço de retirada do estabelecimento é exibido e um campo de número para contato é apresentado (formato: 68 9XXXX-XXXX).
2. **Given** o cliente seleciona "Delivery", **When** a opção é ativada, **Then** campos de endereço (obrigatório), ponto de referência (opcional) e contato (obrigatório) são exibidos.
3. **Given** o cliente seleciona "Delivery", **When** a seção de pagamento é exibida, **Then** quatro cards selecionáveis aparecem: Pix, Dinheiro, Crédito, Débito.
4. **Given** o cliente seleciona "Dinheiro" como pagamento, **When** a opção é ativada, **Then** um campo "Troco para quanto?" é exibido (opcional, numérico).

---

### User Story 3 - Preencher Dados Finais e Enviar Pedido (Priority: P1)

O cliente preenche o nome e observações, e clica em "Enviar pedido pelo WhatsApp" após todos os campos obrigatórios estarem válidos.

**Why this priority**: O envio pelo WhatsApp é o ponto de conversão final do fluxo de pedido.

**Independent Test**: Pode ser testado ao preencher todos os campos obrigatórios, verificar se o botão de envio é habilitado, e clicar para validar a abertura do WhatsApp com mensagem formatada.

**Acceptance Scenarios**:

1. **Given** o modal está aberto, **When** o cliente visualiza a seção de dados finais, **Then** campos de nome (obrigatório) e observações (opcional) são exibidos, sempre visíveis independente do tipo de pedido.
2. **Given** todos os campos obrigatórios estão preenchidos corretamente, **When** o cliente clica em "Enviar pedido pelo WhatsApp", **Then** o WhatsApp é aberto com a mensagem formatada via `wa.me`.
3. **Given** campos obrigatórios estão incompletos ou inválidos, **When** o cliente tenta enviar, **Then** o botão de envio permanece desabilitado e validações visuais são exibidas.

---

### Edge Cases

- O que acontece se o cliente remover todos os itens do carrinho dentro do modal? O modal deve exibir estado vazio e impedir envio.
- Como o sistema lida com o campo de troco quando o valor é menor que o subtotal? Deve exibir mensagem de erro e bloquear envio.
- O que acontece se o cliente deixar o campo de troco em branco? A mensagem enviada deve incluir "Não precisa de troco".
- Qual o comportamento se o cliente mudar de "Delivery" para "Retirada" após preencher dados? Os dados específicos de Delivery devem ser limpos ou preservados?
- Como o sistema lida com o número de WhatsApp de destino se não estiver configurado? Deve usar o padrão (5568999739841) ou exibir erro.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O modal deve abrir ao clicar no botão do carrinho flutuante, com layout full-screen em mobile e centralizado (max-w-lg) em desktop.
- **FR-002**: O modal deve ter overlay escurecido e scroll interno.
- **FR-003**: O cabeçalho do modal deve exibir título "Finalizar Pedido", subtítulo "Revise seu pedido e informe os dados", e botão de fechar (X) no canto superior direito.
- **FR-004**: A seção de itens deve exibir cada item com: quantidade (controles − e +), nome do item, valor unitário × quantidade.
- **FR-005**: Ao reduzir a quantidade de um item para 0, o item deve ser removido automaticamente do carrinho.
- **FR-006**: A seção de itens deve exibir o subtotal (soma dos itens, sem taxa de entrega) ao final da lista.
- **FR-007**: A seção de tipo de pedido deve oferecer dois cards selecionáveis: "Retirada" e "Delivery".
- **FR-008**: Se "Retirada" for selecionada, deve exibir o endereço de retirada do estabelecimento (configurável em constante global) e input de contato (formato: 68 9XXXX-XXXX).
- **FR-009**: Se "Delivery" for selecionado, deve exibir: input de endereço (obrigatório, mínimo 10 caracteres), input de ponto de referência (opcional), input de contato (obrigatório, mínimo 10 dígitos numéricos), e cards de pagamento (Pix, Dinheiro, Crédito, Débito).
- **FR-010**: Se "Dinheiro" for selecionado como pagamento, deve exibir input numérico "Troco para quanto?" (opcional; se deixado em branco, mensagem enviará "Não precisa de troco").
- **FR-011**: A seção de dados finais deve exibir input de nome (obrigatório, mínimo 3 caracteres) e textarea de observações (opcional), sempre visível independente do tipo de pedido.
- **FR-012**: O botão de envio deve ter texto "Enviar pedido pelo WhatsApp" e estar desabilitado até todos os campos obrigatórios estarem preenchidos.
- **FR-013**: Ao clicar no botão de envio, o sistema deve validar o formulário; se válido, abrir `wa.me` com mensagem formatada no seguinte padrão (Opção A): estruturada com emojis e quebras de linha, incluindo: emoji de carrinho + nome do estabelecimento, lista de itens com quantidades e preços, subtotal, tipo de pedido (com emoji de localização), dados do cliente (nome, contato, endereço se delivery), forma de pagamento (com emoji de dinheiro), troco se aplicável, e observações. Exemplo: "🛒 Pedido DiskFood\n\n📦 Itens:\n- 2x Sorvete de Chocolate - R$ 37,80\n\n💰 Subtotal: R$ 37,80\n\n📍 Delivery\nEndereço: Rua das Flores, 123\nContato: 68 99999-9999\nPagamento: Pix\n\n👤 Nome: João\n📝 Obs: Sem açúcar".
- **FR-014**: O número de destino do WhatsApp deve ser configurável em constante global (padrão: 5568999739841).

### Key Entities

- **Pedido**: representa o pedido finalizado, com itens, tipo de pedido (retirada/delivery), dados do cliente, pagamento e observações.
- **ItemPedido**: item do carrinho com quantidade e preço total (unitário × quantidade).
- **DadosCliente**: nome, contato, endereço (se delivery), ponto de referência, observações.
- **Pagamento**: método escolhido (Pix, Dinheiro, Crédito, Débito) e troco (se dinheiro).
- **ConfiguracaoWhatsApp**: número de destino e possíveis outras configurações.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O cliente consegue abrir o modal e revisar todos os itens em até 2 toques.
- **SC-002**: O cliente consegue preencher todos os campos obrigatórios e enviar o pedido em menos de 2 minutos.
- **SC-003**: 100% dos pedidos enviados têm todos os campos obrigatórios preenchidos corretamente (validação antes de abrir WhatsApp).
- **SC-004**: A mensagem do WhatsApp é formatada corretamente com todos os dados do pedido em 100% dos envios.
- **SC-005**: O botão de envio permanece desabilitado até todos os campos obrigatórios estarem válidos (zero envios com dados incompletos).

## Assumptions

- O cliente acessa o cardápio com conexão estável para abrir o WhatsApp.
- O número de WhatsApp do cliente está configurado corretamente no dispositivo para abrir `wa.me`.
- O endereço de retirada do estabelecimento é definido em uma constante global (configurável).
- O subtotal não inclui taxa de entrega (se houver taxa, ela seria adicionada em feature futura).
- A mensagem do WhatsApp será formatada com quebras de linha e emojis para legibilidade (Opção A: estruturada com emojis e seções claras).
- Todos os inputs seguem os padrões de acessibilidade da Constituição (labels, aria-required, role="alert").
- A validação de campos ocorre em tempo real (on blur) e no submit.
