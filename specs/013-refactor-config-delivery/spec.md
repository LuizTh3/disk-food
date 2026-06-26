# Feature Specification: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Feature Branch**: `013-refactor-config-delivery`

**Created**: 2026-06-25

**Status**: Draft

**Input**: User description: "refactor: Transforma página Estabelecimento em Configurações, em admin. Modifica fluxo de pedidos em /pedidos. Coleta imagens de pedidos em /pedidos/{slug} e aumenta tamanho de imagem no modal dos produtos. Em pedidos do tipo delivery eu quero implementar o seguinte fluxo, em /pedidos: Definir frete(Antigo Receber Pedido) > Confirmar. Neste estado terá 3 botões: Whatsapp, editar frete e Cancelar. Ao clicar em Whatsapp será enviada para o wa.me do cliente, com a mensagem formatada que já existe. Após enviar a mensagem o botão whatsapp irá virar Confirmar Pedido, então neste estado terão 3 opções: Confirmar Pedido, Cancelar e Contatar cliente(Antigo Cliente). Ao Confirmar pedido ele irá mudar para Em preparo e irá ficar 3 botões: Enviar p/ entrega, Cancelar e Contatar Cliente. Ao enviar para entrega deve aparecer dois botões: Finalizar e Cancelar. Em todas as etapas o botão de confirmar será obrigatório informar o porquê. Ao clicar na opção Contatar Cliente deve enviar para o wa.me com a mensagem que já existe para a opção Cliente. Em /admin, onde é possível configurar os dados do estabelecimento eu quero transformar em /configuracoes e o /admin será um futuro dashboard, atualmente estará em manutenção. Adicione uma mensagem de manutenção. Em /configurações será possível definir informações do estabelecimento e logo mais abaixo eu quero adicionar outra seção na mesta tela, com título definições: Lá será possível redefinir o email e senha: Senha atual, Nova Senha, nova senha novamente. Se a verificação ocorrer tudo bem, deve ser possível redefinir a senha do email admin@frutos.com no firebase authetication. Cada seção deve ter seu próprio botão de salvar. Em /pedidos/{slug} no histórico do cliente, colete as imagens dos itens que ele comprou. Atualmente apenas existe o campo de imagem, mas não coleta."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gerenciamento de Pedidos Delivery (Priority: P1)

Como administrador, quero gerenciar pedidos do tipo delivery através de um fluxo estruturado em etapas, para que eu possa acompanhar e processar os pedidos desde a definição do frete até a finalização da entrega.

**Why this priority**: O fluxo de delivery é a principal operação do estabelecimento e a mudança no processo de atendimento impacta diretamente a eficiência operacional e a experiência do cliente.

**Independent Test**: Pode ser testado independentemente gerenciando um pedido do tipo delivery do início ao fim, verificando se todas as transições de estado, botões e integrações com WhatsApp funcionam corretamente.

**Acceptance Scenarios**:

1. **Given** um pedido delivery novo recebido, **When** o administrador define o frete e confirma, **Then** o pedido entra no estado "Frete Definido" exibindo os botões WhatsApp, Editar Frete e Cancelar.
2. **Given** um pedido no estado "Frete Definido", **When** o administrador clica em WhatsApp, **Then** o sistema abre o chat do WhatsApp do cliente com a mensagem formatada existente e, ao retornar, o botão "Confirmar Pedido" é adicionado ao lado do botão WhatsApp, mantendo ambos disponíveis.
3. **Given** um pedido aguardando confirmação após contato WhatsApp, **When** o administrador clica em Confirmar Pedido e informa o motivo, **Then** o pedido muda para "Em Preparo" exibindo os botões Enviar para Entrega, Cancelar e Contatar Cliente.
4. **Given** um pedido no estado "Em Preparo", **When** o administrador clica em Enviar para Entrega e informa o motivo, **Then** o pedido muda para "Em Entrega" exibindo os botões Finalizar e Cancelar.
5. **Given** um pedido no estado "Em Entrega", **When** o administrador clica em Finalizar e informa o motivo, **Then** o pedido é marcado como concluído.
6. **Given** um pedido em qualquer estado ativo, **When** o administrador clica em Contatar Cliente, **Then** o sistema abre o chat do WhatsApp do cliente utilizando o template de mensagem existente para contato.

---

### User Story 2 - Restruturação da Página de Configurações (Priority: P2)

Como administrador, quero acessar as configurações do estabelecimento em uma página dedicada /configuracoes e visualizar uma mensagem de manutenção em /admin, para que a interface esteja reorganizada e preparada para o futuro dashboard.

**Why this priority**: A reestruturação das rotas admin é fundamental para a organização da aplicação e cria a base para funcionalidades futuras.

**Independent Test**: Pode ser testado independentemente navegando para /configuracoes e verificando se as configurações do estabelecimento estão disponíveis, e navegando para /admin para verificar a mensagem de manutenção.

**Acceptance Scenarios**:

1. **Given** o administrador acessa /admin, **When** a página carrega, **Then** é exibida uma mensagem indicando que o dashboard está em manutenção.
2. **Given** o administrador acessa /configuracoes, **When** a página carrega, **Then** são exibidas as informações do estabelecimento editáveis e a seção de Definições.
3. **Given** o administrador altera dados na seção Informações do Estabelecimento, **When** clica no botão salvar daquela seção, **Then** apenas os dados daquela seção são persistidos.
4. **Given** o administrador altera dados na seção Definições, **When** clica no botão salvar daquela seção, **Then** apenas os dados daquela seção são persistidos.

---

### User Story 3 - Redefinição de Senha do Administrador (Priority: P3)

Como administrador, quero redefinir a senha da conta admin@frutos.com diretamente na página de configurações, para manter a segurança da conta sem precisar acessar sistemas externos.

**Why this priority**: Permite autogestão de credenciais administrativas, reduzindo dependência de processos externos e aumentando a segurança operacional.

**Independent Test**: Pode ser testado independentemente acessando /configuracoes, preenchendo os campos de redefinição de senha e verificando se a senha é atualizada com sucesso.

**Acceptance Scenarios**:

1. **Given** o administrador acessa a seção Definições em /configuracoes, **When** preenche Senha Atual, Nova Senha e Confirmação de Nova Senha corretamente, **Then** a senha da conta admin@frutos.com é atualizada.
2. **Given** o administrador preenche os campos de senha, **When** a nova senha e a confirmação não coincidem, **Then** o sistema exibe erro de validação e não permite a alteração.
3. **Given** o administrador preenche os campos de senha, **When** a senha atual está incorreta, **Then** o sistema exibe erro de autenticação e não permite a alteração.

---

### User Story 4 - Coleta de Imagens no Histórico de Pedidos (Priority: P4)

Como administrador, quero visualizar as imagens dos produtos no histórico de pedidos do cliente em /pedidos/{slug}, para identificar rapidamente os itens comprados.

**Why this priority**: Melhora a identificação visual dos itens pedidos, facilitando a conferência e atendimento.

**Independent Test**: Pode ser testado independentemente acessando o histórico de um cliente e verificando se as imagens dos produtos comprados são exibidas.

**Acceptance Scenarios**:

1. **Given** o histórico de pedidos de um cliente em /pedidos/{slug}, **When** a página carrega, **Then** cada item comprado exibe a imagem do produto correspondente.
2. **Given** um produto sem imagem cadastrada, **When** exibido no histórico, **Then** o sistema apresenta um estado vazio ou placeholder apropriado.

---

### User Story 5 - Aumento do Tamanho de Imagem no Modal de Produtos (Priority: P5)

Como cliente, quero visualizar imagens maiores no modal de detalhes do produto, para avaliar melhor os itens antes de adicioná-los ao carrinho.

**Why this priority**: Melhora a experiência de navegação do cardápio e auxilia na tomada de decisão de compra.

**Independent Test**: Pode ser testado independentemente abrindo o modal de um produto e verificando se a imagem ocupa uma área maior do modal comparado ao tamanho atual.

**Acceptance Scenarios**:

1. **Given** o cliente abre o modal de um produto, **When** a imagem é carregada, **Then** ela ocupa uma proporção maior da área do modal mantendo a qualidade visual.

---

### Edge Cases

- Quando o cliente não possui WhatsApp cadastrado e o administrador tenta enviar mensagem ou contatar, o sistema DEVE exibir uma tela informando a ausência de WhatsApp, exibindo o nome e o número de telefone do cliente com a opção de copiar o número. Não deve haver integração direta com o telefone.
- Como o sistema lida com tentativas de transição de estado quando o campo de motivo não é preenchido?
- Quando o administrador tenta redefinir a senha com uma nova senha que não atende aos critérios mínimos (mínimo 6 caracteres, pelo menos 1 letra e 1 número), o sistema DEVE exibir erro de validação e não permitir a alteração.
- Quando um pedido é cancelado em qualquer estágio, o sistema DEVE exigir um motivo obrigatório, marcar o pedido como "Cancelado" e permitir que o cliente visualize o status e o motivo em /pedidos, sem enviar notificação automática ao cliente.
- Pedidos existentes no momento da migração para o novo fluxo de delivery devem ser mapeados automaticamente para o estado mais próximo do novo fluxo (ex: pedidos já confirmados vão para "Em Preparo").
- Como o sistema lida com produtos que tiveram suas imagens removidas do catálogo após a compra?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE fornecer um fluxo de gerenciamento de pedidos delivery com os estados: "Frete Definido", "Aguardando Confirmação" (pós-WhatsApp), "Em Preparo", "Em Entrega" e "Concluído".
- **FR-001a**: O sistema DEVE mapear automaticamente pedidos delivery existentes e já em andamento para o estado mais próximo do novo fluxo, sem exigir ação manual do administrador.
- **FR-002**: No estado "Frete Definido", o administrador DEVE visualizar três ações: Enviar Mensagem WhatsApp, Editar Frete e Cancelar Pedido.
- **FR-003**: Ao clicar em Enviar Mensagem WhatsApp, o sistema DEVE abrir o chat do WhatsApp do cliente com o template de mensagem formatada existente.
- **FR-004**: Após o envio da mensagem WhatsApp, o estado do pedido DEVE permitir confirmação, exibindo os botões Confirmar Pedido, Cancelar Pedido, Contatar Cliente e WhatsApp (permitindo reenvio da mensagem).
- **FR-005**: Ao confirmar o pedido, o sistema DEVE transicionar o estado para "Em Preparo" e exibir os botões Enviar para Entrega, Cancelar Pedido e Contatar Cliente.
- **FR-006**: Ao enviar para entrega, o sistema DEVE transicionar o estado para "Em Entrega" e exibir os botões Finalizar Pedido e Cancelar Pedido.
- **FR-007**: Para toda transição de estado que avance o pedido no fluxo (Confirmar Pedido, Enviar para Entrega, Finalizar Pedido), o sistema DEVE exigir que o administrador informe um motivo antes de concluir a ação.
- **FR-007a**: Ao cancelar um pedido em qualquer estágio, o sistema DEVE exigir que o administrador informe um motivo obrigatório antes de concluir o cancelamento.
- **FR-008**: O botão Contatar Cliente DEVE abrir o chat do WhatsApp do cliente utilizando o template de mensagem existente para contato.
- **FR-008a**: Se o cliente não possuir WhatsApp cadastrado, ao tentar enviar mensagem ou contatar, o sistema DEVE exibir uma tela informando a ausência de WhatsApp, exibindo o nome e o número de telefone do cliente com a opção de copiar o número. Não deve haver integração direta com o telefone.
- **FR-009**: A rota /admin existente DEVE ser reaproveitada para exibir uma mensagem de manutenção indicando que se tornará um dashboard futuro.
- **FR-010**: A funcionalidade de configuração do estabelecimento atualmente em /admin DEVE ser movida para a nova rota /configuracoes.
- **FR-011**: A página /configuracoes DEVE conter duas seções distintas: "Informações do Estabelecimento" e "Definições".
- **FR-012**: A seção Informações do Estabelecimento DEVE permitir ao administrador visualizar e editar os dados do estabelecimento.
- **FR-013**: A seção Definições DEVE permitir ao administrador redefinir a senha da conta admin@frutos.com fornecendo: senha atual, nova senha e confirmação da nova senha, com validação antes de aplicar as alterações.
- **FR-013a**: A nova senha DEVE atender aos critérios mínimos de segurança: no mínimo 6 caracteres, incluindo pelo menos 1 letra e 1 número.
- **FR-014**: Cada seção em /configuracoes DEVE possuir seu próprio botão de salvar independente.
- **FR-015**: O sistema DEVE coletar e exibir as imagens dos produtos para cada item no histórico de pedidos do cliente em /pedidos/{slug}.
- **FR-016**: O modal de detalhes do produto DEVE exibir imagens em tamanho aumentado em relação à implementação atual, ocupando maior área do modal.

### Key Entities *(include if feature involves data)*

- **Pedido (Delivery)**: Representa um pedido do tipo delivery. Atributos chave: estado atual, valor do frete, motivo da última transição, histórico de estados.
- **Configuração do Estabelecimento**: Representa os dados cadastrais do estabelecimento. Atributos chave: nome, endereço, telefone, horário de funcionamento, logo.
- **Item de Pedido (Histórico)**: Representa um produto comprado em um pedido. Atributos chave: nome do produto, quantidade, preço, imagem do produto.
- **Credencial Administrativa**: Representa as credenciais de acesso do admin. Atributos chave: e-mail (admin@frutos.com), senha (criptografada).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Administradores conseguem processar um pedido delivery do recebimento à conclusão em menos de 3 minutos em média.
- **SC-002**: 100% dos pedidos delivery seguem o fluxo de estados definido sem possibilidade de pular etapas.
- **SC-003**: Administradores conseguem acessar configurações do estabelecimento e redefinir senha a partir de uma única página de configurações.
- **SC-004**: O histórico de pedidos exibe imagens para 100% dos itens que possuem imagem cadastrada no catálogo.
- **SC-005**: As imagens no modal de produto ocupam pelo menos 40% da área visível do modal, melhorando a clareza visual para o cliente.
- **SC-006**: 100% das ações de avanço de estado em pedidos delivery exigem e registram o motivo informado pelo administrador.

## Clarifications

### Session 2026-06-25

- **Q**: Como o sistema deve considerar que a mensagem WhatsApp foi enviada, alterando o botão para Confirmar Pedido? → **A**: Ao clicar no botão WhatsApp, o sistema abre o chat do cliente. Ao retornar à página, o botão "Confirmar Pedido" é adicionado ao lado do botão WhatsApp, mantendo ambos disponíveis. O administrador pode reenviar a mensagem pelo WhatsApp ou confirmar o pedido a qualquer momento.
- **Q**: Quando o administrador cancela um pedido delivery em qualquer estágio, qual deve ser o comportamento do sistema em relação ao cliente e ao registro do pedido? → **A**: O pedido é marcado como "Cancelado" silenciosamente, sem notificação automática ao cliente. O motivo do cancelamento é obrigatório. O cliente pode visualizar o status "Cancelado" e o motivo em /pedidos.
- **Q**: Como os pedidos delivery existentes e já em andamento devem ser tratados quando o novo fluxo entrar em vigor? → **A**: Pedidos existentes são automaticamente mapeados para o estado mais próximo do novo fluxo (ex: pedidos já confirmados vão para "Em Preparo").
- **Q**: O que acontece quando o cliente não possui WhatsApp cadastrado e o administrador tenta enviar mensagem ou contatar? → **A**: O sistema exibe uma tela informando que o cliente não possui WhatsApp, exibindo o nome e o número de telefone do cliente com a opção de copiar o número. Não há integração direta com o telefone.
- **Q**: Quais critérios mínimos de segurança a nova senha do administrador deve atender? → **A**: A nova senha deve ter no mínimo 6 caracteres, incluindo pelo menos 1 letra e 1 número.

## Assumptions

- Os templates de mensagem para WhatsApp já existem no sistema e serão reutilizados sem alteração no formato.
- Pedidos do tipo retirada (não-delivery) mantêm o fluxo existente atual, não sendo afetados pelas mudanças do fluxo delivery.
- A estrutura de dados de pedidos existente pode acomodar os novos estados e o campo de motivo sem reescrita arquitetural.
- A conta admin@frutos.com já existe no sistema de autenticação.
- As imagens dos produtos já estão disponíveis no catálogo e podem ser referenciadas nos históricos de pedido.
- O campo de motivo para transições de estado é uma observação interna administrativa e não é compartilhada com o cliente.
