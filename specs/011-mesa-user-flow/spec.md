# Feature Specification: Perfil do Usuário, Mesas e Fluxo de Pedidos

**Feature Branch**: `011-mesa-user-flow`

**Created**: 2026-06-25

**Status**: Draft

**Input**: Mudança de função retirada removida; tela de usuário com informações mutáveis e opção de sair; admin gerencia mesas; pedido tipo Mesa com fluxo de Receber → Finalizar; flag Em Preparo; filtro de status.

## User Scenarios & Testing

### User Story 1 - Cliente visualiza e edita seu perfil (Priority: P1)

O cliente acessa pelo menu horizontal uma tela de perfil onde pode visualizar e alterar seu Nome, Número de Contato e Endereço. As alterações são salvas e refletidas imediatamente.

**Why this priority**: É a base para que o cliente mantenha seus dados atualizados sem precisar redigitar a cada pedido.

**Independent Test**: Acessar a tela de perfil, alterar o nome, salvar, e verificar se o nome atualizado aparece no fluxo de pedido.

**Acceptance Scenarios**:

1. **Given** o cliente está logado e acessa o menu horizontal, **When** ele seleciona a opção de perfil, **Then** uma tela é exibida com os campos Nome, Número de Contato e Endereço preenchidos com os dados atuais
2. **Given** a tela de perfil exibe os dados do cliente, **When** ele altera um ou mais campos e confirma, **Then** as alterações são salvas e a tela reflete os novos valores
3. **Given** o cliente tenta salvar um campo obrigatório vazio, **When** ele confirma, **Then** o sistema exibe uma mensagem de erro indicando que o campo não pode ficar vazio

---

### User Story 2 - Cliente sai da conta com confirmação (Priority: P1)

O cliente acessa pelo menu lateral a opção "Sair". Um modal de confirmação é exibido. Ao confirmar, o cliente é desconectado e retorna ao estado não autenticado, onde precisa informar nome e telefone para logar novamente.

**Why this priority**: Garante que o cliente tenha controle sobre sua sessão e evita saídas acidentais.

**Independent Test**: Clicar em "Sair", cancelar o modal (não sai), depois confirmar o modal e verificar que foi desconectado.

**Acceptance Scenarios**:

1. **Given** o cliente está logado e visualiza o menu lateral, **When** ele clica em "Sair", **Then** um modal de confirmação pergunta "Tem certeza que deseja sair?"
2. **Given** o modal de confirmação está aberto, **When** o cliente clica em "Cancelar", **Then** o modal fecha e o cliente permanece logado
3. **Given** o modal de confirmação está aberto, **When** o cliente clica em "Confirmar", **Then** ele é desconectado e retorna à tela de login onde deve informar nome e telefone

---

### User Story 3 - Administrador gerencia mesas (CRUD) (Priority: P1)

No menu do painel administrativo, o administrador acessa a opção "Mesas". Nesta tela, ele pode visualizar, cadastrar, editar e excluir mesas informando o nome ou número.

**Why this priority**: O cadastro de mesas é pré-requisito para o funcionamento do novo tipo de pedido Mesa. Editar e excluir permite manter a lista atualizada.

**Independent Test**: Acessar a tela "Mesas", cadastrar uma mesa com número "05", editar para "06", excluir e verificar que a mesa não aparece mais na lista.

**Acceptance Scenarios**:

1. **Given** o admin está no painel administrativo, **When** ele seleciona a opção "Mesas" no menu, **Then** uma tela é exibida com a lista de mesas cadastradas, botão para cadastrar nova, e opções de editar e excluir por mesa
2. **Given** a tela de Mesas está aberta, **When** o admin informa um nome/número de mesa e confirma o cadastro, **Then** a mesa é adicionada à lista e exibida imediatamente
3. **Given** uma mesa existe na lista, **When** o admin clica em editar, altera o nome/número e confirma, **Then** a mesa é atualizada na lista
4. **Given** uma mesa existe na lista, **When** o admin clica em excluir e confirma a exclusão, **Then** a mesa é removida da lista
5. **Given** o admin tenta cadastrar ou editar uma mesa com nome/número duplicado, **When** ele confirma, **Then** o sistema exibe uma mensagem de erro informando que a mesa já existe
6. **Given** a lista de mesas está visível, **When** o admin visualiza a tela, **Then** cada mesa cadastrada é exibida com seu identificador e opções de ação

---

### User Story 4 - Cliente faz pedido do tipo Mesa (Priority: P1)

Ao finalizar o pedido, o cliente escolhe a modalidade "Mesa". Um seletor exibe todas as mesas cadastradas para que ele escolha. O cliente também informa Contato, Nome e Observações. O pedido é enviado ao admin identificado como tipo Mesa.

**Why this priority**: Substitui a antiga modalidade "Retirada" pelo novo fluxo Mesa, que é central para esta feature.

**Independent Test**: Iniciar um pedido, selecionar modalidade Mesa, escolher mesa "05", preencher contato e observações, finalizar e verificar que o admin recebe o pedido como tipo Mesa.

**Acceptance Scenarios**:

1. **Given** o cliente está finalizando um pedido, **When** ele seleciona a modalidade "Mesa", **Then** um seletor é exibido com todas as mesas cadastradas disponíveis
2. **Given** o cliente selecionou a modalidade Mesa, **When** ele visualiza o formulário, **Then** os campos "Contato", "Nome do Cliente" e "Observações" estão disponíveis para preenchimento
3. **Given** o cliente preencheu contato, nome, observações e selecionou uma mesa, **When** ele finaliza o pedido, **Then** o pedido é enviado ao admin com tipo "Mesa" e os dados da mesa selecionada
4. **Given** o admin recebe um pedido tipo Mesa, **When** ele visualiza o card do pedido, **Then** o pedido é identificado como "Mesa [número]" com os dados de contato, nome e observações do cliente

---

### User Story 5 - Administrador gerencia pedidos tipo Mesa (Priority: P1)

O admin visualiza os pedidos Mesa na lista. Inicialmente o pedido está "Aguardando". O admin pode "Receber" (muda para "Em Preparo"), "Finalizar" (muda para "Finalizado") ou "Cancelar". O botão "Cliente" aparece após "Receber" e some após "Finalizar". Cancelar fica disponível até "Finalizar".

**Why this priority**: Define o fluxo operacional completo para pedidos tipo Mesa no admin.

**Independent Test**: Receber um pedido Mesa, verificar se o botão Cliente aparece, clicar em Cliente e verificar redirecionamento WhatsApp, depois Finalizar e verificar que botões Cliente e Cancelar desaparecem.

**Acceptance Scenarios**:

1. **Given** um pedido Mesa recém-chegado com status "Aguardando", **When** o admin visualiza o card, **Then** os botões "Receber" e "Cancelar" estão disponíveis, e "Cliente" não está disponível
2. **Given** o admin clica em "Receber", **When** o pedido é aceito, **Then** o status muda para "Em Preparo" e o botão "Cliente" fica disponível
3. **Given** o pedido está em "Em Preparo", **When** o admin clica em "Cliente", **Then** o WhatsApp é aberto com mensagem contendo: confirmação de recebimento, itens do pedido, número da mesa e valor total
4. **Given** o pedido está em "Em Preparo", **When** o admin clica em "Finalizar", **Then** o status muda para "Finalizado", e os botões "Cancelar" e "Cliente" deixam de ser exibidos
5. **Given** um pedido em qualquer status antes de "Finalizado", **When** o admin clica em "Cancelar", **Then** o status muda para "Cancelado" e os botões de ação são removidos

---

### User Story 6 - Administrador filtra pedidos por status (Priority: P2)

No painel admin, o administrador pode filtrar a lista de pedidos pelos status: Todos, Aguardando, Em Preparo, Saiu para Entrega, Finalizado.

**Why this priority**: Melhora a organização e produtividade do admin ao gerenciar múltiplos pedidos.

**Independent Test**: Selecionar o filtro "Em Preparo" e verificar que apenas pedidos com esse status são exibidos.

**Acceptance Scenarios**:

1. **Given** o painel admin exibe a lista de pedidos, **When** o admin seleciona o filtro "Aguardando", **Then** apenas pedidos com status "Aguardando" são exibidos
2. **Given** o painel admin exibe a lista de pedidos, **When** o admin seleciona o filtro "Todos", **Then** todos os pedidos independente do status são exibidos
3. **Given** um filtro de status está ativo, **When** o admin seleciona outro filtro, **Then** a lista é atualizada para refletir apenas o status selecionado

---

### Edge Cases

- Cliente tenta salvar perfil sem alterar nada: o sistema deve permitir salvar sem erro
- Cliente tenta sair enquanto um pedido está em andamento (carrinho não vazio): o sistema deve limpar o carrinho automaticamente ao confirmar a saída
- Admin tenta cadastrar ou editar mesa com nome vazio: sistema deve rejeitar
- Admin tenta excluir mesa com pedidos em andamento: o sistema deve bloquear a exclusão e exibir mensagem "Mesa possui pedidos em andamento. Finalize-os antes de excluir"
- Pedido Mesa é recebido mas a mesa não existe mais (foi removida entre o pedido e o recebimento): o admin ainda deve conseguir processar o pedido
- Cliente seleciona Mesa mas não há mesas cadastradas: o sistema deve exibir mensagem "Nenhuma mesa disponível" e bloquear finalização
- Admin tenta cancelar pedido já finalizado: opção de cancelamento não deve estar disponível
- Filtro retorna zero resultados: exibir mensagem "Nenhum pedido encontrado"

## Requirements

### Functional Requirements

- **FR-001**: O sistema deve exibir uma tela de perfil do cliente acessível pelo menu horizontal, contendo os campos editáveis: Nome, Número de Contato e Endereço
- **FR-002**: O sistema deve permitir que o cliente salve alterações no perfil e refleti-las imediatamente
- **FR-003**: O sistema deve validar campos obrigatórios no perfil e exibir mensagem de erro se estiverem vazios
- **FR-004**: O sistema deve exibir no menu lateral a opção "Sair" que abre um modal de confirmação
- **FR-005**: O sistema deve desconectar o cliente ao confirmar a saída e retorná-lo ao estado não autenticado
- **FR-006**: O sistema deve cancelar a saída se o cliente fechar o modal ou clicar em "Cancelar"
- **FR-007**: O painel admin deve ter uma opção "Mesas" no menu que exibe a lista de mesas cadastradas com opções de cadastrar, editar e excluir
- **FR-008**: O sistema deve permitir ao admin cadastrar mesas informando nome ou número, editar mesas existentes e excluir mesas, validando contra duplicatas em todas as operações
- **FR-009**: A modalidade "Retirada" deve ser substituída por "Mesa" nas opções de tipo de pedido. Todos os arquivos, componentes, referências, variáveis, constantes, textos e lógicas relacionadas a "Retirada" devem ser removidos ou substituídos - nada obsoleto deve permanecer
- **FR-010**: Ao selecionar a modalidade "Mesa", o sistema deve exibir um seletor com todas as mesas cadastradas
- **FR-011**: O sistema deve coletar "Contato", "Nome do Cliente" e "Observações" ao finalizar um pedido Mesa
- **FR-012**: O sistema deve enviar pedidos Mesa para o admin identificados com o número da mesa
- **FR-013**: O admin deve poder "Receber" um pedido Mesa, alterando seu status de "Aguardando" para "Em Preparo"
- **FR-014**: O admin deve poder "Finalizar" um pedido Mesa, alterando seu status para "Finalizado"
- **FR-015**: O admin deve poder "Cancelar" um pedido Mesa em qualquer status antes de "Finalizado", informando motivo obrigatório antes de confirmar
- **FR-016**: O botão "Cliente" deve ficar disponível após "Receber" e desaparecer após "Finalizar"
- **FR-017**: O botão "Cancelar" deve ficar disponível até "Finalizar" e desaparecer após
- **FR-018**: Ao clicar em "Cliente" em um pedido Mesa, o sistema deve abrir o WhatsApp com mensagem contendo: confirmação de recebimento, itens do pedido, número da mesa e valor total. Para pedidos Delivery, o comportamento do botão "Cliente" permanece inalterado (comportamento atual)
- **FR-019**: O painel admin deve exibir a flag "Em Preparo" (visualmente similar à flag "Aguardando") logo abaixo dela nos cards de pedido
- **FR-020**: O painel admin deve oferecer filtros de status: Todos, Aguardando, Em Preparo, Saiu para Entrega, Finalizado
- **FR-021**: O filtro de status deve atualizar a lista de pedidos exibindo apenas os pedidos com o status selecionado

### Key Entities

- **Cliente/Usuário**: Representa o cliente do estabelecimento com dados de Nome, Número de Contato e Endereço. Pode estar autenticado ou não.
- **Mesa**: Representa uma mesa física do estabelecimento, identificada por nome ou número. Cadastrada pelo admin.
- **Pedido (tipo Mesa)**: Pedido realizado por cliente sentado em uma mesa. Contém contato do cliente, nome, observações, referência à mesa, itens, totais e status.
- **Status de Pedido**: Estado do pedido no fluxo: Aguardando, Em Preparo, Saiu para Entrega (apenas delivery), Finalizado, Cancelado.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Cliente consegue acessar e editar todos os campos do perfil em até 3 cliques
- **SC-002**: Cliente consegue sair da conta com confirmação em até 2 cliques
- **SC-003**: Admin consegue cadastrar uma nova mesa em até 15 segundos
- **SC-004**: Admin consegue receber e finalizar um pedido Mesa em até 3 cliques cada ação
- **SC-005**: Admin consegue notificar cliente via WhatsApp com dados do pedido Mesa em 1 clique
- **SC-006**: Admin consegue filtrar pedidos por status em até 2 cliques
- **SC-007**: Todas as mesas cadastradas aparecem no seletor do cliente ao finalizar pedido Mesa
- **SC-008**: Cliente não consegue finalizar pedido Mesa sem selecionar uma mesa

## Clarifications

### Session 2026-06-25

- Q: Quando o cliente sai da conta com itens no carrinho, o carrinho deve ser limpo ou preservado? → A: O carrinho deve ser limpo ao sair. Itens não salvos não persistem entre sessões.
- Q: O admin pode apenas cadastrar mesas, ou também editar e excluir? → A: O admin pode cadastrar, editar nome/número e excluir mesas (CRUD completo).
- Q: O botão "Cliente" deve ter o mesmo comportamento para pedidos de Entrega e Mesa? → A: Comportamentos diferentes. Mesa envia confirmação de recebimento com itens, mesa e valor; Delivery mantém o comportamento atual (contato com itens detalhados e total).
- Q: O cancelamento de pedidos Mesa deve exigir motivo obrigatório? → A: Sim, motivo obrigatório, igual ao Delivery.
- Q: O que deve acontecer ao excluir mesa com pedidos em andamento? → A: Bloquear exclusão com mensagem "Mesa possui pedidos em andamento. Finalize-os antes de excluir".
- Nota: Todo código, dados e referências obsoletas do tipo de pedido "Retirada" devem ser removidos — nada deve permanecer no código ou nos dados.

## Assumptions

- O fluxo de login existente (informar nome e telefone) continuará funcionando como está
- A modalidade "Entrega" permanece inalterada com seu fluxo atual
- Pedidos já existentes com modalidade "Retirada" não precisam ser migrados para Mesa
- As flags visuais "Aguardando" e "Em Preparo" seguem o mesmo padrão visual (badge/ícone) no card do admin
- O filtro "Saiu para Entrega" aplica-se apenas a pedidos do tipo delivery e não afeta pedidos Mesa
- Ao clicar em "Cliente", o WhatsApp abre com link wa.me e texto pré-preenchido (mesmo mecanismo atual)
- O botão "Cancelar" exige motivo obrigatório para pedidos Mesa, mesmo comportamento do Delivery
- Os dados de perfil do cliente (nome, contato, endereço) são persistidos e recuperados na próxima sessão
