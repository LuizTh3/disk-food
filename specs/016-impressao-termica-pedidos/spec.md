# Feature Specification: Impressão Térmica de Pedidos

**Feature Branch**: `016-impressao-termica-pedidos`

**Created**: 2026-07-14

**Status**: Draft

**Input**: User description: "feat: Impressão térmica. Em http://localhost:5173/admin/pedidos no modal do pedido eu quero colocar um botão de imprimir. Ao apertar esse botão deve ser montado uma tela para impressão em papel de até 80mm (impressora térmica). Todas as informações do pedido devem ser exportadas para impressão de forma légivel. Utilize uma fonte grande e negrita para sair bem na impressão."

## Clarifications

### Session 2026-07-14

- **Q**: Ao clicar em imprimir, o sistema deve abrir a caixa de diálogo do navegador diretamente ou exibir uma pré-visualização dedicada primeiro? → **A**: Abrir a caixa de diálogo de impressão do navegador imediatamente (Option A).
- **Q**: Além dos campos mínimos já listados, o comprovante impresso deve incluir o status atual do pedido e informações de desconto/cupom? → **A**: Sim, incluir status atual do pedido e informações de desconto/cupom (Option A).
- **Q**: Qual tamanho mínimo de fonte deve ser considerado "grande" para garantir legibilidade na impressão térmica? → **A**: 14 pontos equivalentes.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Imprimir pedido a partir do modal (Priority: P1)

Como administrador, quero imprimir as informações de um pedido diretamente do modal de detalhes do pedido, para que eu possa ter um comprovante físico legível na cozinha ou no caixa.

**Why this priority**: Esta é a funcionalidade central solicitada. Sem ela, o administrador continua dependendo de anotações manuais ou visualização em tela, aumentando o risco de erros operacionais.

**Independent Test**: Pode ser testada isoladamente abrindo um pedido no painel administrativo e acionando a impressão; o resultado deve ser uma página impressa com todas as informações relevantes do pedido.

**Acceptance Scenarios**:

1. **Given** que o administrador está visualizando a lista de pedidos no painel admin, **When** ele abre o modal de um pedido específico, **Then** deve haver um botão visível de imprimir no modal.
2. **Given** que o modal do pedido está aberto, **When** o administrador clica no botão de imprimir, **Then** o sistema deve abrir a caixa de diálogo de impressão do navegador com o conteúdo já formatado para papel térmico de até 80mm.
3. **Given** que a caixa de diálogo de impressão foi aberta, **When** o administrador confirma a impressão, **Then** todas as informações do pedido devem ser impressas de forma legível.

---

### User Story 2 - Ler pedido impresso em papel térmico (Priority: P2)

Como operador da cozinha ou caixa, quero receber o pedido impresso com letras grandes e em negrito, para que eu consiga lê-lo rapidamente mesmo em ambiente movimentado.

**Why this priority**: A legibilidade é um requisito explícito do usuário e impacta diretamente a eficiência operacional. Pedidos difíceis de ler podem causar preparo incorreto ou atrasos.

**Independent Test**: Pode ser testada imprimindo um pedido completo e verificando se todos os dados essenciais (itens, quantidades, valores, observações e dados do cliente) são legíveis sem esforço visual.

**Acceptance Scenarios**:

1. **Given** que a visualização de impressão foi gerada, **When** o pedido é enviado para a impressora térmica, **Then** o conteúdo deve utilizar fonte grande e negrita nos dados principais.
2. **Given** que o pedido possui múltiplos itens e observações, **When** impresso, **Then** cada item deve aparecer separado e identificado, mantendo a clareza do pedido.

---

### Edge Cases

- O que acontece quando o pedido contém muitos itens e a altura do papel térmico é limitada? O sistema deve permitir que a impressora quebre a página automaticamente sem perda de informação.
- Como o sistema lida com pedidos que possuem observações longas ou variações de produto? As informações devem ser exibidas por completo, respeitando a largura máxima de 80mm.
- O que ocorre se o administrador cancelar a impressão na caixa de diálogo do navegador? O sistema deve retornar ao modal do pedido sem alterar seu estado.
- Como é apresentado um pedido sem itens ou com dados incompletos? O layout deve continuar legível e indicar claramente quais informações estão ausentes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O modal de detalhes do pedido no painel administrativo deve exibir um botão de imprimir.
- **FR-002**: Ao acionar o botão de imprimir, o sistema deve abrir a caixa de diálogo de impressão do navegador com uma visualização de impressão contendo todas as informações do pedido.
- **FR-003**: A visualização de impressão deve ser formatada para papel de até 80mm de largura, compatível com impressoras térmicas comuns.
- **FR-004**: O layout impresso deve utilizar fonte grande (mínimo de 14 pontos equivalentes) e negrita nos dados principais do pedido para garantir legibilidade.
- **FR-005**: O conteúdo impresso deve incluir, no mínimo: identificação do pedido, status atual, data e hora, dados do cliente, itens do pedido (nome, quantidade, preço unitário, subtotal), observações ou variações dos itens, valores totais, forma de pagamento/entrega, e informações de desconto ou cupom aplicado.
- **FR-006**: A impressão deve funcionar a partir do navegador padrão, sem necessidade de instalação adicional.
- **FR-007**: O administrador deve poder cancelar a impressão e retornar ao modal do pedido sem perder o contexto.

### Key Entities *(include if feature involves data)*

- **Pedido**: Representa a compra realizada pelo cliente. Contém identificador, status atual, data/hora, dados do cliente, itens, valores totais, descontos ou cupons aplicados, observações gerais, forma de pagamento e modalidade de entrega/retirada.
- **Item do Pedido**: Representa um produto incluído no pedido. Contém nome do produto, quantidade, preço unitário, subtotal, observações e variações selecionadas.
- **Cliente**: Representa quem realizou o pedido. Contém nome e telefone, quando disponíveis.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O administrador deve conseguir iniciar a impressão de um pedido em até 2 cliques a partir da lista de pedidos.
- **SC-002**: 100% das informações obrigatórias do pedido devem aparecer no comprovante impresso sem truncamento na largura de 80mm.
- **SC-003**: 95% dos comprovantes impressos devem ser legíveis sem ajustes manuais de zoom ou configuração da impressora.
- **SC-004**: O tempo entre o clique em imprimir e a exibição da caixa de diálogo de impressão deve ser inferior a 2 segundos.
- **SC-005**: O layout impresso deve manter a hierarquia visual do pedido, destacando itens, quantidades e total com fonte grande e negrita.
- **SC-006**: A fonte dos dados principais do pedido impresso deve ter, no mínimo, 14 pontos equivalentes.

## Assumptions

- O administrador utiliza uma impressora térmica padrão com bobina de 80mm.
- O navegador do administrador possui uma impressora configurada e acessível.
- O fluxo de impressão utilizará a caixa de diálogo nativa do navegador para seleção da impressora.
- O conteúdo do pedido pode variar em quantidade de itens e observações, mas deve ser sempre exibido por completo.
- A experiência de impressão será otimizada para papel térmico; impressão em formatos maiores (A4, etc.) não é foco desta funcionalidade.
