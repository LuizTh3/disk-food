# Feature Specification: Refatoração do Fluxo de Pedidos

**Feature Branch**: `010-refactor-order-flow`

**Created**: 2026-06-22

**Status**: Draft

**Input**: Descrição do usuário com correções de bugs, reformulação de textos, melhorias no painel admin, e ajustes no modal de finalização.

## User Scenarios & Testing

### User Story 1 - Admin visualiza resumo do pedido na lista (Priority: P1)

O administrador acessa o painel e vê a lista de pedidos. Cada pedido exibe, antes de ser expandido: número do pedido (#N), data, horário, nome do cliente, lista resumida de produtos (ex.: 1x 2 Bolas, 1x Picolé de Morango), valor total em Reais, status atual e botão de expandir.

**Why this priority**: É a primeira informação que o admin precisa para gerenciar pedidos — saber o essencial sem precisar abrir cada um.

**Independent Test**: Criar um pedido com 3 itens, verificar se o card na lista do admin mostra número, data/horário, cliente, resumo de produtos, total, status e botão expandir.

**Acceptance Scenarios**:

1. **Given** um pedido recebido no painel, **When** a lista de pedidos é renderizada, **Then** cada card exibe: "Pedido #N", data e horário, "Cliente: [nome]", produtos em formato "Nx [nome]", total em R$, status, e botão de expandir
2. **Given** um pedido com 5 itens, **When** o card é exibido, **Then** os produtos são listados de forma resumida (ex.: "2x Pizza, 1x Refrigerante, ...")

---

### User Story 2 - Admin visualiza detalhes completos ao expandir pedido (Priority: P1)

Ao clicar em expandir no card do pedido, o admin vê todos os dados detalhados: itens com descrição completa incluindo subcategorias e itens filhos (para produtos dinâmicos), cálculo discriminado de cada item, endereço com ponto de referência, forma de pagamento, observações.

**Why this priority**: O admin precisa de todas as informações para preparar o pedido corretamente.

**Independent Test**: Expandir um pedido com produto dinâmico e verificar se os filhos (subcategorias/itens) são exibidos com seus valores individuais.

**Acceptance Scenarios**:

1. **Given** um pedido com produto dinâmico (ex.: 2 Bolas de Sorvete com sabores e adicionais), **When** o admin expande o pedido, **Then** os itens filhos são exibidos abaixo do pai com subcategoria, nome do item e valor individual
2. **Given** um pedido com endereço de delivery, **When** expandido, **Then** exibe "Endereço: [logradouro]" e "Ponto de referência: [referencia]"
3. **Given** um pedido com múltiplos itens, **When** expandido, **Then** cada item mostra nome, quantidade, valor unitário e subtotal

---

### User Story 3 - Admin edita frete durante preparo (Priority: P2)

Após aceitar um pedido com frete, o admin pode editar o valor do frete enquanto o status estiver "em preparo".

**Why this priority**: O valor do frete pode precisar de ajuste dependendo da distância ou acordos com o cliente.

**Independent Test**: Aceitar pedido com frete, mudar para "em preparo", editar o valor do frete e verificar se o total é recalculado.

**Acceptance Scenarios**:

1. **Given** um pedido em "em preparo" com modalidade delivery, **When** o admin edita o valor do frete, **Then** o total do pedido é recalculado (subtotal + novo frete)
2. **Given** um pedido em status diferente de "em preparo", **When** o admin tenta editar o frete, **Then** a opção de edição não está disponível

---

### User Story 4 - Admin cancela pedido em qualquer status (Priority: P2)

O botão "Entrar em contato" se transforma em "Cancelar" em todos os status onde o cancelamento é permitido (todos exceto "Entregue" e "Retirado"). Ao clicar, o admin informa o motivo do cancelamento e confirma. O botão "Cliente" continua funcionando normalmente independente do status.

**Why this priority**: Permite ao admin gerenciar imprevistos (item em falta, cliente desistiu, problemas na entrega) de forma rápida e documentada em qualquer etapa.

**Independent Test**: Colocar pedido em "em preparo", clicar em "Cancelar", preencher motivo, confirmar e verificar status alterado para "cancelado".

**Acceptance Scenarios**:

1. **Given** um pedido em qualquer status exceto "Entregue" ou "Retirado", **When** o admin visualiza o card, **Then** o botão exibe "Cancelar"
2. **Given** um pedido "Entregue" ou "Retirado", **When** o admin visualiza o card, **Then** o botão exibe "Entrar em contato" (cancelamento não disponível)
3. **Given** o admin clica em "Cancelar", **When** o formulário de motivo é exibido, **Then** o admin deve preencher o motivo antes de confirmar
4. **Given** o motivo preenchido, **When** o admin confirma o cancelamento, **Then** o status do pedido muda para "cancelado" e o motivo é registrado
5. **Given** um pedido cancelado, **When** o card é exibido, **Then** o botão "Entrar em contato" reaparece para que o admin possa avisar o cliente manualmente
6. **Given** um pedido em qualquer status, **When** o admin clica em "Cliente", **Then** a ação de contato com o cliente é executada normalmente

---

### User Story 5 - Cliente insere telefone sem parênteses (Priority: P2)

No modal de finalização do pedido, o campo de contato (telefone) aceita entrada sem parênteses, no formato "68 99973-9841". O campo é limpo e formatado corretamente.

**Why this priority**: Melhora a usabilidade do formulário de pedido, evitando frustração com máscaras inadequadas.

**Independent Test**: Digitar "68 99973-9841" no campo de contato e verificar se o valor é aceito e salvo corretamente.

**Acceptance Scenarios**:

1. **Given** o modal de finalização aberto, **When** o usuário digita o telefone no formato "68 99973-9841", **Then** o campo aceita e formata corretamente sem parênteses
2. **Given** um usuário com telefone já cadastrado, **When** o campo é preenchido automaticamente, **Then** o número é exibido no formato "XX XXXXX-XXXX" sem parênteses

---

### User Story 6 - Admin envia mensagens reformuladas ao cliente (Priority: P2)

Os textos enviados via WhatsApp são reformulados conforme especificado e enviados abrindo link `wa.me` com o texto pré-preenchido: contato com itens detalhados e total, notificação de preparo, aviso de saída para entrega e aviso de pronto para retirada.

**Why this priority**: Mensagens claras e completas melhoram a comunicação com o cliente e reduzem dúvidas.

**Independent Test**: Clicar em "Entrar em Contato" e verificar se o texto gerado contém itens detalhados e total, sem informações extras.

**Acceptance Scenarios**:

1. **Given** o admin clica em "Entrar em Contato", **When** o texto é gerado, **Then** ele contém: saudação, nome do cliente, itens detalhados (com subcategorias e valores), e termina em "Total: R$X"
2. **Given** o admin clica em "Cliente" com pedido em "em preparo", **When** o texto é gerado, **Then** ele contém: saudação, confirmação de recebimento, número do pedido, itens detalhados, forma de pagamento, endereço, ponto de referência e agradecimento
3. **Given** um pedido sai para entrega, **When** o texto é gerado, **Then** contém: "Oba, [nome]! O seu pedido já saiu para entrega!" e agradecimento
4. **Given** um pedido fica pronto para retirada, **When** o texto é gerado, **Then** contém: "Oba, [nome]! O seu pedido já está pronto para retirada!"

### Edge Cases

- Pedido sem itens filhos (produto simples): a exibição detalhada deve mostrar apenas o item principal
- Pedido com múltiplos produtos dinâmicos: cada um deve exibir seus respectivos filhos corretamente
- Cancelamento sem motivo: o sistema deve exigir motivo antes de confirmar
- Frete editado para valor negativo: o sistema deve rejeitar valores inválidos
- Frete com valor R$ 0,00: exibir "Frete: Grátis" em vez de "Frete: R$ 0,00"
- Telefone com caracteres especiais: máscara deve aceitar apenas dígitos e espaços/hífen no formato correto
- Pedido com modalidade "retirada": não deve exibir campo de endereço nem frete
- Cliente sem ponto de referência: exibir apenas "Endereço:" sem o campo de referência

## Requirements

### Functional Requirements

- **FR-001**: O campo de contato (telefone) no modal de finalização deve aceitar e exibir o formato "XX XXXXX-XXXX" sem parênteses
- **FR-002**: O ponto de referência deve ser coletado no formulário de delivery e salvo no pedido
- **FR-003**: O card do pedido na lista do admin deve exibir antes da expansão: número, data, horário, nome do cliente, resumo de produtos, total, status e botão expandir
- **FR-004**: Ao expandir um pedido, o admin deve ver todos os detalhes: itens com descrição completa incluindo subcategorias e itens filhos, valores individuais, endereço com ponto de referência
- **FR-005**: O admin deve poder editar o valor do frete quando o pedido estiver com status "em preparo"; o valor deve ser >= R$ 0,00, e quando for R$ 0,00 deve exibir "Frete: Grátis"
- **FR-006**: O botão "Entrar em contato" deve se transformar em "Cancelar" em todos os status onde o cancelamento é permitido (todos exceto "Entregue" e "Retirado"). Após o cancelamento, o botão "Entrar em contato" retorna para que o admin decida se quer avisar o cliente manualmente
- **FR-007**: Ao clicar em "Cancelar", o admin deve informar o motivo do cancelamento (campo obrigatório) antes de confirmar. Não há notificação automática ao cliente — o admin usa o botão "Entrar em contato" se desejar
- **FR-008**: O sistema deve gerar texto reformulado para "Entrar em Contato" contendo: saudação, nome do cliente, itens detalhados com valores, encerrando em "Total: R$X", e abrir link `wa.me` com o texto pré-preenchido
- **FR-009**: O sistema deve gerar texto reformulado para notificação de "em preparo" contendo: saudação, confirmação, número do pedido, itens detalhados, forma de pagamento, endereço, ponto de referência, e abrir link `wa.me` com o texto pré-preenchido
- **FR-010**: O sistema deve gerar texto reformulado para "saiu para entrega" e "pronto para retirada", e abrir link `wa.me` com o texto pré-preenchido
- **FR-011**: O botão "Cliente" deve continuar funcionando normalmente independente do status do pedido

### Key Entities

- **Pedido**: Contém dados do cliente, itens, totais, status, endereço, ponto de referência, forma de pagamento, observações, motivo de cancelamento
- **Item do Pedido**: Produto com quantidade, preço unitário, preço total, variação (se houver), itens filhos (para produtos dinâmicos com subcategoria e valor individual)
- **Card de Pedido (Admin)**: Visualização resumida na lista com número, data/horário, cliente, produtos, total, status, botão expandir
- **Modal de Detalhes (Admin)**: Visualização expandida com todos os dados do pedido de forma discriminada

## Success Criteria

### Measurable Outcomes

- **SC-001**: Admin consegue visualizar informações essenciais de qualquer pedido em menos de 2 segundos sem precisar expandir
- **SC-002**: Admin consegue editar frete e ver total recalculado em até 3 cliques
- **SC-003**: Admin consegue cancelar pedido com motivo em até 4 cliques
- **SC-004**: Admin consegue enviar mensagem de contato com itens detalhados em até 2 cliques
- **SC-005**: Cliente consegue digitar telefone no formato sem parênteses sem erros de máscara
- **SC-006**: Todas as mensagens enviadas ao cliente seguem exatamente os templates especificados

## Clarifications

### Session 2026-06-22

- Q: Ao cancelar um pedido, o cliente deve receber notificação automática via WhatsApp? → A: Não. O botão "Entrar em contato" retorna após o cancelamento para que o admin decida se quer avisar o cliente manualmente.
- Q: Quais os limites para edição do valor do frete? → A: Qualquer valor >= R$ 0,00. Quando valor for R$ 0,00 exibir "Frete: Grátis".
- Q: Como o texto gerado pelo sistema chega ao cliente? → A: O sistema abre link `wa.me` com o texto pré-preenchido (mesmo mecanismo atual).

## Assumptions

- O fluxo de aceptação de pedidos com frete já existe e será estendido para permitir edição posterior
- O botão "Entrar em contato" e "Cliente" já existem no painel admin e serão modificados
- As mensagens WhatsApp já são geradas pelo sistema e serão reformuladas
- O recálculo do total ao editar frete segue a fórmula: subtotal + novo frete; o valor minimo é R$ 0,00
- O motivo de cancelamento é um campo de texto livre obrigatório; não há notificação automática ao cliente
- O mecanismo de envio das mensagens WhatsApp reformuladas é o mesmo já existente: abrir link `wa.me` com o texto pré-preenchido
- Produtos dinâmicos já possuem estrutura de pai-filho no carrinho e pedido
- A formatação do telefone sem parênteses se aplica tanto à entrada manual quanto ao preenchimento automático
- Deve ser possível cancelar o pedido em todos os status, exceto "Entregue" e "Retirado". O botão "Entrar em contato" se transforma em "Cancelar" quando o cancelamento é permitido.
