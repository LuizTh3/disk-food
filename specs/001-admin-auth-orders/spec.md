# Feature Specification: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

**Feature Branch**: `[001-admin-auth-orders]`

**Created**: 2026-06-21

**Status**: Draft

**Input**: User description: "feat: tela de autenticação para usuário adm, mudança de fluxo de pedidos e ajustes técnicos.

Em /admin eu quero adicionar uma tela de login obrigatória. Nela será possível realizar o login, e salvar o login. Deve ter uma boa segurança. Além disso adicione a compatibilidade da tela de admin com o tema escuro e adicione a opção para ativar e desativar o modo escuro. 

Ao fim do fluxo de pedidos dos usuários eu não quero mais redirecionar ao whatsapp. Agora quando o cliente enviar o pedido ele será enviado para uma nova tela em /admin(Pedidos). Essa tela irá receber os pedidos por seções de modais com as informações básicas do pedido. Ao clicar em expandir deve ser possível visualizar as demais informações em um modal centralizado. Os pedidos mais antigos serão jogados para baixo em modelo cascata. O pedido deve ter o status(Aguardando, Em preparo, saiu para enteega/pronto para retirar e etc.). Após selecionar um pedido, no modal deve ter todas as informações do pedido e a opção de Receber pedido e Cancelar pedido, ao selecionar Receber pedido deve abrir uma opção de inserir frete(opcional), com base em uma análise manual do endereço o atendente pode inserir o frete, ao deixar o frete sem valor ou == 0 o sistema deve considerar gratuito. Ao cancelar um pedido deve abrir uma opção para inserir o motivo(opcional). Após o atendente aceitar o pedido e selecionar o frete deve ter uma opção de Cliente, ao selecionar o atendente deve ser redirecionado para o perfil do whatsapp do cliente com um texto pré moldado com as informações do pedido: Pedido recebido e em Preparo, dados do pedido, valores e forma de pagamento. O texto deve ser suave, organizado e sem emojis. Além dessas duas opções deve haver uma de Entrar em contato com o cliente. Onde ele monta um texto do tipo: Bom dia, estamos entrando em contato referente ao pedido Nª... e informações do pedido, caso o atendente precise trocar algum item ou qualquer outro problema. 
Quando o cliente finalizar o pedido, deve aparecer um modal informando que o pedido foi enviado e que em instantes receberá mensagem do estabelecimento, também deve ser possível visualizar o status do pedido pela tela de pedidos do cliente.

Quando um pedido for aceito deve ter a opção de enviar para entrega, ao pressionar o botão o status do pedido muda e abre o contato do cliente informando que o pedido Nª.. saiu para a entrega. Após isso deverá ser possível finalizar a entrega."

## Clarifications

### Session 2026-06-21

- **Q1**: Qual o método de autenticação do administrador e como a conta é criada? → **A**: Firebase Authentication com email/senha. A conta administrativa é gerenciada diretamente no console do Firebase; não há tela de cadastro de admin no aplicativo.
- **Q2**: O frete é definido uma única vez por pedido ou pode ser alterado posteriormente? → **A**: O frete é definido uma única vez no momento em que o atendente aceita o pedido. Após aceite, o valor do frete é fixo.
- **Q3**: O cliente deve ser notificado automaticamente quando o status muda (ex: para "Saiu para entrega")? → **A**: Sim, ao mudar o status para "Saiu para entrega" ou "Pronto para retirada", o sistema abre o WhatsApp do cliente com mensagem pré-moldada informando a mudança de status.
- **Q4**: Qual o mecanismo de persistência da sessão do administrador? → **A**: Usar persistência nativa do Firebase Auth (`browserLocalPersistence`), gerenciada pelo SDK. Não armazenar tokens manualmente em localStorage.
- **Q5**: Como o administrador deve ser alertado de novos pedidos? → **A**: Som de alerta automático ao chegar novo pedido, usando o arquivo localizado em `public/songs/pedido.mp3`. A notificação sonora deve tocar sempre que um pedido com status "Aguardando" entra na fila.
- **Q6**: Qual o formato do número/identificador do pedido? → **A**: Número sequencial baseado na semana atual (ex: #1, #2...). O contador reseta ao virar a semana (domingo → segunda).

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Login Administrativo (Priority: P1)

Um administrador deve poder acessar o painel administrativo de forma segura, com autenticação obrigatória e persistência de sessão.

**Why this priority**: Sem autenticação segura, o painel administrativo fica exposto a acessos não autorizados, comprometendo dados do estabelecimento.

**Independent Test**: Pode ser testado isoladamente verificando se o acesso a /admin exige login e se a sessão persiste após recarregar a página.

**Acceptance Scenarios**:

1. **Given** um usuário não autenticado tenta acessar `/admin`, **When** a página carrega, **Then** ele é redirecionado para a tela de login do admin
2. **Given** a tela de login do admin está aberta, **When** o administrador insere credenciais válidas (email/senha) e confirma, **Then** ele é redirecionado para o painel administrativo
3. **Given** um administrador autenticado, **When** recarrega a página ou retorna após fechar o navegador, **Then** a sessão é restaurada automaticamente (persistência de login)
4. **Given** um administrador autenticado, **When** clica em "Sair", **Then** a sessão é encerrada e ele é redirecionado para a tela de login
5. **Given** um usuário não autenticado tenta acessar `/admin/pedidos` diretamente pela URL, **When** a página carrega, **Then** ele é redirecionado para a tela de login

---

### User Story 2 — Tema Escuro no Painel Admin (Priority: P2)

O administrador deve poder alternar entre tema claro e escuro no painel administrativo, com compatibilidade visual em todas as telas do admin.

**Why this priority**: Melhora a usabilidade em ambientes com pouca luz e alinha com padrões modernos de interface. A separação de interfaces (Princípio II da Constituição) exige que o tema do admin seja independente do tema público.

**Independent Test**: Pode ser testado alternando o tema e verificando se todos os componentes do painel admin refletem a mudança.

**Acceptance Scenarios**:

1. **Given** o administrador está no painel admin com tema claro, **When** clica no botão de alternar tema, **Then** a interface muda para o tema escuro imediatamente
2. **Given** o administrador selecionou o tema escuro, **When** navega entre diferentes páginas do admin, **Then** o tema escuro permanece ativo em todas as telas
3. **Given** o administrador selecionou o tema escuro, **When** fecha e reabre o navegador, **Then** a preferência de tema é preservada
4. **Given** o tema escuro está ativo, **When** o administrador visualiza listas, formulários, modais e botões, **Then** todos os elementos mantêm contraste adequado e legibilidade

---

### User Story 3 — Envio de Pedido pelo Cliente sem Redirecionamento WhatsApp (Priority: P1)

Um cliente que finaliza um pedido no cardápio deve receber uma confirmação visual de que o pedido foi enviado, sem ser redirecionado automaticamente para o WhatsApp.

**Why this priority**: Esta é a mudança central no fluxo de pedidos. O cliente precisa ter certeza de que o pedido foi registrado no sistema, e o estabelecimento gerencia o atendimento pelo painel admin.

**Independent Test**: Pode ser testado finalizando um pedido e verificando se aparece o modal de confirmação e se o pedido é salvo com status "Aguardando".

**Acceptance Scenarios**:

1. **Given** um cliente logado com itens no carrinho, **When** clica em "Enviar pedido", **Then** um modal aparece confirmando que o pedido foi enviado e que ele receberá mensagem do estabelecimento em instantes
2. **Given** o modal de confirmação está visível, **When** o cliente clica em "OK" ou fecha o modal, **Then** ele é redirecionado para a tela de pedidos do cliente
3. **Given** um pedido foi enviado, **When** o cliente acessa a tela "Pedidos" no menu lateral, **Then** o pedido aparece com status "Aguardando"
4. **Given** um cliente não logado finaliza um pedido pelo carrinho, **When** o pedido é enviado, **Then** o perfil é criado automaticamente e o pedido é salvo com status "Aguardando"

---

### User Story 4 — Gestão de Pedidos no Painel Admin (Priority: P1)

Um administrador autenticado deve visualizar todos os pedidos recebidos em uma tela dedicada, organizados em cascata com os mais recentes no topo, e poder gerenciar o status de cada pedido.

**Why this priority**: É o núcleo operacional da mudança de fluxo. Sem essa tela, o estabelecimento não consegue receber e gerenciar pedidos.

**Independent Test**: Pode ser testado criando pedidos pelo fluxo do cliente e verificando se eles aparecem corretamente na tela `/admin/pedidos`.

**Acceptance Scenarios**:

1. **Given** o administrador está na tela `/admin/pedidos`, **When** há pedidos com status "Aguardando", **Then** eles aparecem na seção superior, com informações básicas (número do pedido, nome do cliente, telefone, resumo dos itens, total)
2. **Given** há múltiplos pedidos na tela, **When** o administrador visualiza a lista, **Then** os pedidos mais antigos aparecem abaixo dos mais recentes (modelo cascata)
3. **Given** um pedido está na lista, **When** o administrador clica em "Expandir", **Then** um modal centralizado abre com todas as informações do pedido: itens completos (nome, quantidade, valor unitário, valor total), subtotal, frete, total, forma de pagamento, endereço de entrega (se delivery), observações, troco (se dinheiro)
4. **Given** o modal de detalhes está aberto, **When** o administrador clica em "Receber pedido", **Then** aparece um campo para inserir o valor do frete (opcional); se deixado vazio ou zero, o frete é considerado gratuito
5. **Given** o administrador inseriu o frete e confirmou, **When** o pedido é aceito, **Then** o status muda para "Em preparo" e o total é recalculado (subtotal + frete)
6. **Given** o modal de detalhes está aberto, **When** o administrador clica em "Cancelar pedido", **Then** aparece um campo para inserir o motivo do cancelamento (opcional) e, após confirmação, o status muda para "Cancelado"
7. **Given** um pedido foi aceito e está em "Em preparo", **When** o administrador clica em "Enviar para entrega" (delivery) ou "Pronto para retirada" (retirada), **Then** o status é atualizado e o WhatsApp do cliente é aberto com mensagem pré-moldada informando a mudança de status
8. **Given** um pedido está "Saiu para entrega" ou "Pronto para retirada", **When** o administrador clica em "Finalizar entrega" ou "Finalizar retirada", **Then** o status muda para "Entregue" ou "Retirado"

---

### User Story 5 — Comunicação com o Cliente pelo Admin (Priority: P2)

O administrador deve poder entrar em contato com o cliente via WhatsApp a partir do painel, com mensagens pré-moldadas contextualizadas.

**Why this priority**: Facilita a comunicação operacional entre estabelecimento e cliente, reduzindo erros de digitação e padronizando o atendimento.

**Independent Test**: Pode ser testado clicando nos botões de contato e verificando se o WhatsApp abre com o texto correto.

**Acceptance Scenarios**:

1. **Given** um pedido foi aceito e está "Em preparo", **When** o administrador clica em "Cliente" no modal de detalhes, **Then** o WhatsApp do cliente é aberto com mensagem pré-moldada: "Pedido recebido e em preparo", dados do pedido, valores e forma de pagamento — texto suave, organizado, sem emojis
2. **Given** o modal de detalhes está aberto, **When** o administrador clica em "Entrar em contato com o cliente", **Then** o WhatsApp do cliente é aberto com mensagem pré-moldada do tipo: "Bom dia, estamos entrando em contato referente ao pedido Nº [número]" e informações do pedido, permitindo que o atendente edite antes de enviar

---

### User Story 6 — Acompanhamento de Status pelo Cliente (Priority: P2)

Um cliente logado deve poder acompanhar o status atual de seus pedidos na tela "Pedidos", com atualizações em tempo real conforme o administrador altera o status no painel.

**Why this priority**: Transparência para o cliente sobre o andamento do pedido, reduzindo ansiedade e contatos repetidos ao estabelecimento.

**Independent Test**: Pode ser testado alterando o status de um pedido no painel admin e verificando se a mudança reflete na tela de pedidos do cliente.

**Acceptance Scenarios**:

1. **Given** um cliente logado acessa a tela "Pedidos", **When** há pedidos em andamento, **Then** cada pedido exibe o status atual (Aguardando, Em preparo, Saiu para entrega, etc.)
2. **Given** um pedido está com status "Em preparo", **When** o administrador muda o status para "Saiu para entrega", **Then** o cliente visualiza o novo status na tela de pedidos em tempo real
3. **Given** um pedido foi cancelado pelo administrador, **When** o cliente visualiza seu histórico, **Then** o pedido aparece com status "Cancelado" e, se houver motivo, o motivo é exibido

---

### Edge Cases

- What happens when o administrador tenta acessar `/admin` sem internet? → Exibir tela de erro amigável indicando falta de conexão
- What happens when o administrador está deslogado e tenta acessar `/admin/pedidos` diretamente? → Redirecionar para `/admin/login`
- What happens when um pedido é aceito com frete zero? → O sistema deve exibir "Frete: Grátis" ou "Frete: R$ 0,00" tanto no painel quanto nas comunicações
- What happens when o cliente tenta acessar a tela de pedidos sem estar logado? → Exibir o modal de login solicitando nome e celular
- What happens when o administrador cancela um pedido que já foi aceito? → O status muda para "Cancelado", o pedido permanece visível no histórico do cliente
- What happens when o cliente envia um pedido mas o admin ainda não visualizou? → O pedido fica em "Aguardando" indefinidamente até o admin interagir
- What happens when há muitos pedidos (ex: 50+) na tela do admin? → A lista deve continuar funcionando com scroll infinito ou paginação, mantendo o modelo cascata
- What happens when o cliente finaliza um pedido com modalidade retirada? → O frete não é solicitado ao admin; o fluxo pula diretamente para "Em preparo"
- What happens when dois pedidos são criados exatamente ao mesmo tempo? → O Firestore transactions garantem que cada pedido receba um número sequencial único naquela semana

## Requirements *(mandatory)*

### Functional Requirements

#### Autenticação e Tema do Admin

- **FR-001**: O sistema DEVE exigir autenticação obrigatória para acessar qualquer rota sob `/admin`
- **FR-002**: A tela de login do admin DEVE solicitar email e senha
- **FR-003**: O sistema DEVE persistir a sessão do administrador, restaurando o login após recarregamento da página
- **FR-004**: O sistema DEVE fornecer uma opção de logout acessível em todas as telas do painel admin
- **FR-005**: O painel administrativo DEVE ser compatível com tema escuro
- **FR-006**: O sistema DEVE fornecer um botão de alternância de tema (claro/escuro) visível em todas as telas do admin
- **FR-007**: A preferência de tema do administrador DEVE ser persistida entre sessões

#### Fluxo de Pedidos do Cliente

- **FR-008**: Ao finalizar um pedido, o cliente NÃO DEVE mais ser redirecionado automaticamente para o WhatsApp
- **FR-009**: Ao finalizar um pedido, o sistema DEVE exibir um modal de confirmação informando que o pedido foi enviado e que o estabelecimento entrará em contato em breve
- **FR-010**: Após o modal de confirmação, o cliente DEVE ser redirecionado para a tela "Pedidos"
- **FR-011**: O pedido enviado DEVE ser salvo com status inicial "Aguardando"

#### Gestão de Pedidos no Painel Admin

- **FR-012**: A tela `/admin/pedidos` DEVE exibir todos os pedidos recebidos, organizados em cascata com os mais recentes no topo
- **FR-013**: Cada pedido na lista DEVE exibir informações básicas: número do pedido, nome do cliente, telefone, resumo dos itens, valor total
- **FR-014**: O administrador DEVE poder clicar em "Expandir" para visualizar todas as informações do pedido em um modal centralizado
- **FR-015**: No modal de detalhes, ao clicar em "Receber pedido", o sistema DEVE solicitar o valor do frete (opcional); frete zero ou vazio DEVE ser considerado gratuito
- **FR-016**: Ao aceitar um pedido, o status DEVE mudar para "Em preparo" e o total DEVE ser recalculado incluindo o frete
- **FR-017**: No modal de detalhes, ao clicar em "Cancelar pedido", o sistema DEVE solicitar o motivo do cancelamento (opcional) e o status DEVE mudar para "Cancelado"
- **FR-018**: Para pedidos delivery aceitos, o sistema DEVE oferecer a opção "Enviar para entrega", que altera o status para "Saiu para entrega"
- **FR-019**: Para pedidos retirada aceitos, o sistema DEVE oferecer a opção "Pronto para retirada", que altera o status para "Pronto para retirada"
- **FR-020**: Após "Saiu para entrega" ou "Pronto para retirada", o sistema DEVE oferecer a opção de finalizar ("Entregue" ou "Retirado")
- **FR-021**: Ao aceitar um pedido, o sistema DEVE oferecer a opção "Cliente" que abre o WhatsApp do cliente com mensagem pré-moldada confirmando recebimento e informando dados do pedido
- **FR-022**: O sistema DEVE oferecer a opção "Entrar em contato com o cliente" que abre o WhatsApp com mensagem pré-moldada genérica para comunicação operacional
- **FR-023**: Todas as mensagens pré-moldadas para o cliente DEVEm ser textuais, organizadas, suaves e sem emojis

#### Acompanhamento pelo Cliente

- **FR-024**: A tela "Pedidos" do cliente DEVE exibir o status atual de cada pedido
- **FR-025**: O status exibido na tela do cliente DEVE refletir as mudanças feitas pelo administrador em tempo real
- **FR-026**: Pedidos cancelados DEVEm exibir o motivo do cancelamento, quando disponível
- **FR-027**: Todo pedido criado DEVE receber um número sequencial baseado na semana atual (ex: #1, #2...), resetando automaticamente toda segunda-feira

### Key Entities *(include if feature involves data)*

- **Administrador**: Representa o usuário do painel admin. Atributos: email, senha (hash gerenciado pelo Firebase Auth), sessão persistente, preferência de tema
- **Pedido** (atualizado): Representa uma compra realizada. Atributos atualizados: status agora inclui `aguardando` como status inicial; `taxaEntrega` passa a ser definida pelo admin no momento do aceite (anteriormente era fixa); `motivoCancelamento` (string, opcional) adicionado quando status é `cancelado`; `numeroPedido` (number) — sequencial da semana atual, reseta toda segunda-feira
- **StatusPedido** (atualizado enum):
  | Valor | Descrição |
  |---|---|
  | `aguardando` | Pedido enviado pelo cliente, aguardando aceite do admin |
  | `em_preparo` | Admin aceitou o pedido e iniciou preparo |
  | `saiu_para_entrega` | Pedido saiu para entrega (apenas delivery) |
  | `pronto_para_retirada` | Pedido pronto para retirada (apenas retirada) |
  | `entregue` | Pedido entregue ao cliente (apenas delivery) |
  | `retirado` | Cliente retirou o pedido |
  | `cancelado` | Pedido cancelado pelo admin |

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O administrador deve conseguir fazer login em menos de 10 segundos
- **SC-002**: A sessão do administrador deve persistir por pelo menos 7 dias sem necessidade de novo login
- **SC-003**: A alternância de tema claro/escuro deve refletir em toda a interface em menos de 500ms
- **SC-004**: Um pedido enviado pelo cliente deve aparecer na tela `/admin/pedidos` em menos de 3 segundos
- **SC-005**: O administrador deve conseguir aceitar um pedido e definir o frete em menos de 15 segundos
- **SC-006**: 95% dos clientes devem conseguir acompanhar o status atualizado do pedido sem recarregar a página
- **SC-007**: O tempo médio entre o cliente enviar o pedido e o admin visualizá-lo deve ser menor que 5 segundos
- **SC-008**: A taxa de conversão de pedidos não deve diminuir com a remoção do redirecionamento direto para WhatsApp

## Assumptions

- A autenticação do administrador utiliza Firebase Authentication com email/senha, conforme previsto na Constituição do projeto
- A conta administrativa é criada e gerenciada diretamente no console do Firebase; não há auto-cadastro de administradores pelo aplicativo
- O tema escuro do painel admin é independente do tema da interface pública do cardápio
- A comunicação com o cliente via WhatsApp continua sendo feita através de links `https://wa.me/`; o administrador utiliza o próprio dispositivo/dispositivo do estabelecimento para enviar as mensagens
- O frete é definido manualmente pelo atendente com base em análise do endereço do cliente; não há integração com APIs de cálculo de frete
- O status do pedido é atualizado em tempo real via listeners do Firestore tanto no painel admin quanto na tela de pedidos do cliente
- Pedidos com modalidade retirada não solicitam valor de frete no momento do aceite
- A tela de pedidos do cliente (interface pública) já existe (feature 006) e será estendida para exibir status atualizados; não será recriada do zero
