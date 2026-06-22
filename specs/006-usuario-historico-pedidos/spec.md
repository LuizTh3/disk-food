# Feature Specification: Usuário, Histórico de Pedidos e Perfil de Produtos

**Feature Branch**: `[006-usuario-historico-pedidos]`

**Created**: 2026-06-18

**Status**: Draft

**Input**: User description: "feat: adiciona validação de usuário, históricos de acessos e cria um perfil para os produtos.\n\nNa tela inicial, assim que ela for acessada por um usuário que não esteja logado deve aparecer um modal onde ele possa colocar o nome completo e o número de celular. Caso o usuário não informe o número e o nome para fazer login, assim que ele preencher o formulário do carrinho deve ser coletado o telefone e o nome completo e criar um usuário para ele. O usuário não vai ter autenticação, vai servir apenas para salvar histórico de pedidos, e o endereço. Assim, toda vez que o usuário for realizar um pedido novamente, os campos de nome, telefone e endereço devem ser preenchidos automaticamente, em delivery. Caso seja retirada, preencher telefone e nome completo.\n\nNa página inicial, no menu lateral, deve ter a opção Pedidos. Se um usuário que não estiver logado tenta acessar Pedidos deve abrir o modal pedindo para ele realizar o login. Essa aba será responsável por mostrar o último pedido realizado, ver o status do pedido e logo abaixo deve ter os últimos pedidos realizados em uma lista vertical, com um máximo de 5 itens por paginação de histórico - Apenas o histórico deve paginar. Em Pedidos deve mostrar apenas uma breve descrição do que foi pedido e um botão para adicionar os mesmos itens no carrinho novamente. Ao clicar no pedido deve abrir uma tela de detalhes sobre o pedido. Será informado os itens que foram pedidos(fotinha na esquerda e título na direita e valor logo abaixo do título), o resumo de valores: Subtotal, taxa de entrega e total, a forma de pagamento, o Endereço de entrega e uma opção para adicionar os itens novamente ao carrinho, igual a tela anterior."

## Clarifications

### Session 2026-06-18

- **Q1**: O histórico de pedidos deve ser vinculado apenas ao dispositivo (local) ou ao número de celular (permitindo sincronização futura)? → **A**: O número de celular é o identificador único do usuário. O histórico de pedidos será compartilhado entre dispositivos quando o usuário informar o mesmo número de celular, exigindo persistência em backend/cloud (ex: Firebase Firestore) desde a implementação inicial.
- **Q2**: Quais são os status possíveis de um pedido e como o cliente os visualiza? → **A**: Ciclo completo de delivery: `Recebido`, `Em preparo`, `Saiu para entrega` / `Pronto para retirada`, `Entregue` / `Retirado`, `Cancelado`. O administrador atualiza manualmente via painel admin. O cliente visualiza o status atual em tempo real na tela de Pedidos e nos detalhes do pedido.
- **Q3**: O sistema deve validar ou confirmar de alguma forma que o usuário é realmente o dono do número de celular informado? → **A**: Apenas validação de formato (DDD + 9 dígitos, máscara visual). Não há verificação de posse do número (OTP/SMS) por limitações de custo do plano gratuito. O acesso ao histórico é baseado no conhecimento do número de telefone.
- **Q4**: Ao clicar em "Adicionar ao carrinho" para repetir um pedido anterior, o sistema deve substituir o carrinho atual ou adicionar os itens aos que já existem? → **A**: Adicionar os itens do pedido repetido ao carrinho atual, somando quantidades se o mesmo produto já existir. Exibir um resumo do que foi adicionado.
- **Q5**: Como o sistema deve se comportar quando o usuário acessa a tela de Pedidos mas ainda não possui nenhum pedido no histórico? → **A**: Exibir uma mensagem amigável ilustrando o estado vazio (ex: "Você ainda não fez nenhum pedido") com um botão de call-to-action para voltar ao cardápio e começar a comprar.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cadastro Rápido na Tela Inicial (Priority: P1)

Um cliente que acessa o cardápio pela primeira vez deve poder informar seu nome completo e número de celular através de um modal exibido automaticamente na tela inicial, permitindo que o sistema reconheça suas preferências e histórico em visitas futuras.

**Why this priority**: Este é o ponto de entrada fundamental para toda a funcionalidade de personalização e histórico de pedidos. Sem o cadastro inicial, nenhum dos outros benefícios (preenchimento automático, histórico) pode ser oferecido.

**Independent Test**: Pode ser testado independentemente verificando se o modal aparece para usuários não logados e se os dados informados são persistidos para uso futuro.

**Acceptance Scenarios**:

1. **Given** um usuário não logado acessa a tela inicial, **When** a página carrega, **Then** um modal é exibido solicitando nome completo e número de celular
2. **Given** o modal de cadastro está aberto, **When** o usuário preenche nome e celular válidos e confirma, **Then** o modal fecha e o usuário é considerado logado para aquela sessão
3. **Given** um usuário já logado, **When** acessa a tela inicial, **Then** o modal de cadastro não é exibido

---

### User Story 2 - Cadastro pelo Carrinho (Priority: P1)

Um cliente que ignora ou fecha o modal inicial deve ainda poder ser cadastrado no momento de finalizar o pedido, coletando nome e telefone diretamente do formulário do carrinho, garantindo que nenhum pedido seja perdido por falta de identificação.

**Why this priority**: Garante que o fluxo de pedido não seja interrompido e que todos os clientes possam finalizar compras mesmo sem ter passado pelo cadastro inicial, mantendo a fricção mínima conforme princípio da Constituição.

**Independent Test**: Pode ser testado fechando o modal inicial, adicionando itens ao carrinho e verificando se ao preencher o formulário do carrinho os dados de nome e telefone são salvos como perfil do usuário.

**Acceptance Scenarios**:

1. **Given** um usuário não logado ignorou o modal inicial, **When** preenche o formulário do carrinho com nome e telefone, **Then** um perfil de usuário é criado automaticamente com esses dados
2. **Given** um usuário já logado, **When** acessa o formulário do carrinho, **Then** os campos de nome e telefone já estão preenchidos com seus dados salvos

---

### User Story 3 - Preenchimento Automático de Dados (Priority: P2)

Um cliente que já realizou pedidos anteriores deve ter seus dados pessoais preenchidos automaticamente nos formulários de novo pedido, reduzindo o tempo de finalização e melhorando a experiência de compra.

**Why this priority**: Reduz significativamente a fricção no fluxo de pedido recorrente, alinhado com o princípio de fluxo linear sem fricção. Impacta diretamente na conversão de pedidos repetidos.

**Independent Test**: Pode ser testado realizando um primeiro pedido, depois iniciando um novo pedido e verificando se os campos são preenchidos automaticamente conforme a modalidade escolhida.

**Acceptance Scenarios**:

1. **Given** um usuário logado inicia um novo pedido com modalidade delivery, **When** acessa o formulário de finalização, **Then** os campos de nome, telefone e endereço de entrega estão preenchidos automaticamente
2. **Given** um usuário logado inicia um novo pedido com modalidade retirada, **When** acessa o formulário de finalização, **Then** apenas os campos de nome e telefone estão preenchidos automaticamente
3. **Given** um usuário altera seu endereço no formulário preenchido automaticamente, **When** finaliza o pedido, **Then** o novo endereço é salvo para preenchimentos futuros

---

### User Story 4 - Histórico de Pedidos (Priority: P2)

Um cliente logado deve poder acessar uma área dedicada a visualizar seus pedidos anteriores, incluindo o pedido mais recente com status atual e uma lista paginada de pedidos passados, com opção de readicionar itens ao carrinho.

**Why this priority**: Funcionalidade central para fidelização do cliente, permitindo repetição de pedidos com facilidade. Representa o valor principal do cadastro do usuário.

**Independent Test**: Pode ser testado realizando pedidos de teste, acessando a área "Pedidos" pelo menu lateral e verificando a exibição do último pedido, status e lista paginada.

**Acceptance Scenarios**:

1. **Given** um usuário logado acessa o menu lateral, **When** clica em "Pedidos", **Then** é exibida a tela com o último pedido realizado e seu status atual
2. **Given** a tela de Pedidos está aberta, **When** o usuário visualiza o histórico, **Then** os pedidos anteriores são exibidos em lista vertical com breve descrição e botão para readicionar ao carrinho
3. **Given** o histórico possui mais de 5 pedidos, **When** o usuário navega, **Then** a lista é paginada mostrando no máximo 5 itens por página
4. **Given** um usuário não logado tenta acessar "Pedidos", **When** clica na opção do menu, **Then** o modal de login é exibido solicitando nome e celular
5. **Given** um usuário logado acessa "Pedidos" mas ainda não realizou nenhum pedido, **When** a tela carrega, **Then** é exibida uma mensagem amigável de estado vazio com um botão para navegar ao cardápio

---

### User Story 5 - Detalhes do Pedido (Priority: P3)

Um cliente deve poder visualizar os detalhes completos de qualquer pedido realizado, incluindo todos os itens com imagem, título e valor, resumo financeiro, forma de pagamento e endereço de entrega, com opção de repetir o pedido inteiro.

**Why this priority**: Proporciona transparência e confiança ao cliente sobre seus pedidos anteriores. O botão de repetir pedido oferece conveniência adicional, mas é secundário à visualização de detalhes.

**Independent Test**: Pode ser testado clicando em um pedido do histórico e verificando se todos os elementos detalhados são exibidos corretamente.

**Acceptance Scenarios**:

1. **Given** um usuário está na tela de Pedidos, **When** clica em um pedido específico, **Then** é exibida a tela de detalhes com todos os itens do pedido
2. **Given** a tela de detalhes está aberta, **When** o usuário visualiza os itens, **Then** cada item exibe a foto à esquerda, título à direita e valor abaixo do título
3. **Given** a tela de detalhes está aberta, **When** o usuário visualiza o resumo, **Then** são exibidos subtotal, taxa de entrega e total
4. **Given** a tela de detalhes está aberta, **When** o usuário visualiza as informações complementares, **Then** são exibidos a forma de pagamento e o endereço de entrega
5. **Given** a tela de detalhes está aberta e o carrinho atual possui itens, **When** o usuário clica em "Adicionar ao carrinho", **Then** os itens do pedido são somados ao carrinho atual (incrementando quantidades de produtos duplicados) e um resumo do que foi adicionado é exibido

---

### Edge Cases

- What happens when o usuário fecha o modal de cadastro sem preencher dados? → O sistema aguarda o preenchimento no formulário do carrinho
- How does system handle usuário que limpa os dados do navegador? → O perfil e histórico são recuperados do backend ao informar o mesmo número de celular
- What happens when um pedido do histórico contém produtos que foram removidos do cardápio? → O sistema deve exibir o pedido normalmente, mas o botão "Adicionar ao carrinho" pode adicionar apenas os itens ainda disponíveis
- How does system handle tentativa de acesso direto à URL de Pedidos sem estar logado? → Redirecionar ou exibir o modal de login
- What happens when o usuário tem apenas um pedido no histórico? → A seção de histórico mostra apenas aquele item, sem paginação
- How does system handle pedidos com modalidade retirada vs delivery no histórico? → Pedidos retirada não exibem endereço de entrega nos detalhes
- What happens when o usuário informa um número de celular já cadastrado? → O sistema deve carregar o perfil e histórico existentes associados a esse número
- What happens when o usuário informa um número de celular em formato inválido? → O sistema deve exibir mensagem de erro e não permitir a confirmação
- What happens when o usuário clica "Adicionar ao carrinho" mas o carrinho atual já possui itens? → Os itens do pedido repetido são somados ao carrinho existente, incrementando quantidades de produtos duplicados
- What happens when o usuário clica "Adicionar ao carrinho" mas alguns produtos do pedido antigo foram removidos do cardápio? → São adicionados apenas os produtos ainda disponíveis, com notificação sobre os itens indisponíveis
- What happens when o usuário acessa Pedidos mas ainda não fez nenhum pedido? → O sistema exibe mensagem amigável de estado vazio com call-to-action para navegar ao cardápio

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE exibir um modal de cadastro na tela inicial quando um usuário não logado acessa o cardápio
- **FR-002**: O modal DEVE solicitar nome completo e número de celular do usuário
- **FR-003**: Se o usuário não preencher o modal inicial, o sistema DEVE coletar nome e telefone no formulário do carrinho e criar um perfil de usuário
- **FR-004**: O perfil do usuário NÃO DEVE exigir autenticação com senha ou métodos tradicionais de login
- **FR-005**: O sistema DEVE armazenar nome, telefone e endereço do usuário para uso em pedidos futuros
- **FR-006**: Em pedidos com modalidade delivery, o sistema DEVE preencher automaticamente nome, telefone e endereço de entrega
- **FR-007**: Em pedidos com modalidade retirada, o sistema DEVE preencher automaticamente apenas nome e telefone
- **FR-008**: O menu lateral DEVE conter uma opção "Pedidos" acessível a partir da página inicial
- **FR-009**: Se um usuário não logado tentar acessar "Pedidos", o sistema DEVE exibir o modal de cadastro
- **FR-010**: A tela de Pedidos DEVE exibir o último pedido realizado com seu status atual
- **FR-011**: A tela de Pedidos DEVE exibir um histórico de pedidos anteriores em formato de lista vertical
- **FR-012**: O histórico de pedidos DEVE ser paginado com no máximo 5 itens por página
- **FR-013**: Apenas o histórico de pedidos anteriores DEVE ser paginado; o último pedido DEVE ser sempre visível
- **FR-014**: Cada item do histórico DEVE exibir uma breve descrição do pedido e um botão para adicionar os mesmos itens ao carrinho, somando quantidades aos itens já existentes no carrinho atual
- **FR-015**: Ao clicar em um pedido do histórico, o sistema DEVE abrir uma tela de detalhes do pedido
- **FR-016**: A tela de detalhes DEVE exibir cada item com foto à esquerda, título à direita e valor abaixo do título
- **FR-017**: A tela de detalhes DEVE exibir o resumo de valores: subtotal, taxa de entrega e total
- **FR-018**: A tela de detalhes DEVE exibir a forma de pagamento utilizada
- **FR-019**: A tela de detalhes DEVE exibir o endereço de entrega (quando aplicável)
- **FR-020**: A tela de detalhes DEVE conter uma opção para adicionar todos os itens do pedido ao carrinho novamente, somando quantidades aos itens já existentes e exibindo um resumo do que foi adicionado
- **FR-021**: O sistema DEVE associar cada pedido realizado ao perfil do usuário logado
- **FR-022**: Se um usuário informar um número de celular já cadastrado, o sistema DEVE carregar o perfil e histórico de pedidos existentes associados a esse número
- **FR-023**: O número de celular DEVE ser tratado como identificador único do perfil do usuário, permitindo sincronização entre dispositivos
- **FR-024**: O sistema DEVE validar o formato do número de celular (DDD + 9 dígitos) com máscara visual antes de permitir a confirmação
- **FR-025**: O sistema DEVE criar ou atualizar o perfil do usuário diretamente ao informar nome e telefone válidos, sem etapas adicionais de confirmação
- **FR-026**: O identificador único do usuário DEVE ser gerado a partir de um hash SHA-256 do número de telefone no formato E.164, garantindo que o mesmo telefone sempre acesse o mesmo perfil
- **FR-027**: Quando o usuário acessar a tela de Pedidos sem possuir pedidos no histórico, o sistema DEVE exibir uma mensagem amigável de estado vazio com um botão de call-to-action para navegar ao cardápio

### Key Entities *(include if feature involves data)*

- **Usuário (Cliente)**: Representa o perfil do cliente. Atributos: nome completo, número de celular (identificador único), endereço de entrega (logradouro, número, complemento, bairro, cidade, referência)
- **Pedido**: Representa uma compra realizada. Atributos: identificador único, data/hora, itens do pedido, subtotal, taxa de entrega, total, forma de pagamento, modalidade (delivery/retirada), endereço de entrega (quando delivery), status do pedido (`Recebido`, `Em preparo`, `Saiu para entrega` / `Pronto para retirada`, `Entregue` / `Retirado`, `Cancelado`), referência ao usuário
- **Item do Pedido**: Representa um produto dentro de um pedido. Atributos: referência ao produto, quantidade, valor unitário, valor total do item
- **Produto**: Representa um item do cardápio. Atributos: nome, descrição, valor, imagem, categoria, disponibilidade

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um novo usuário deve conseguir se cadastrar em menos de 10 segundos (preenchendo nome e celular)
- **SC-002**: Usuários recorrentes devem ter os campos de delivery preenchidos automaticamente em menos de 2 segundos após iniciar um novo pedido
- **SC-003**: 95% dos usuários logados devem conseguir visualizar seu histórico de pedidos na primeira tentativa de acesso
- **SC-004**: O tempo para readicionar um pedido anterior ao carrinho deve ser de no máximo 3 cliques
- **SC-005**: O histórico de pedidos deve carregar completamente em menos de 3 segundos, mesmo com 5 itens por página
- **SC-006**: A taxa de conversão de pedidos por usuários cadastrados deve ser maior ou igual à taxa de usuários não cadastrados (sem aumento de fricção)
- **SC-007**: O modal de cadastro inicial não deve ser exibido para usuários que já possuem perfil salvo

## Assumptions

- O número de celular do usuário é o identificador único do perfil, permitindo recuperação do histórico em qualquer dispositivo ao informar o mesmo número
- Os dados do usuário e histórico de pedidos devem ser persistidos em backend/cloud (ex: Firebase Firestore) desde a implementação inicial para viabilizar sincronização entre dispositivos
- A estrutura de dados deve estar preparada para integração com Firebase Firestore conforme princípio V da Constituição
- O "perfil para os produtos" mencionado na descrição refere-se à exibição detalhada de cada produto dentro do histórico de pedidos (foto, título, valor)
- Não haverá recuperação de conta por senha nesta versão; o acesso ao histórico é feito apenas informando o número de celular
- O sistema valida o formato do número de celular (DDD + 9 dígitos) mas não exige confirmação OTP por limitações de custo do plano gratuito
- O status do pedido será atualizado manualmente pelo administrador ou pelo sistema de forma assíncrona
- Produtos removidos do cardápio após um pedido ainda devem aparecer no histórico, mas podem não estar disponíveis para readicionar ao carrinho
- A paginação do histórico utiliza navegação simples (próxima/anterior ou números de página)
