# Feature Specification: Admin Toggle Recursos

**Feature Branch**: `015-admin-toggle-recursos`

**Created**: 2026-06-29

**Status**: Draft

**Input**: User description: "Quero elaborar 3 implementações:
Implementação 1:
Para produtos dinâmicos, eu quero poder ativar e inativar as subcategorias e os itens da subcategoria. Caso uma subcategoria inteira seja inativada, todos os itens serão, caso um item seja inativado, apenas ele é afetado.

Implementação 2:
Em admin/configuracoes eu quero adicionar um botão responsável por dar permissão de som ao site, assim é possível adicionar o arquivo pedido.mp3 toda vez que um pedido novo chega, para avisar o adm. Para isso a tela de admin deve estar aberta.

Implementação 3:
Em admin/configuracoes eu quero adicionar mais uma opção, responsável por deixar o estabelecimento aberto e fechado, definido pelo próprio admin. Ao setar como fechado, o cliente poderá visualizar os itens, mas não poderá enviar pedidos. A informação Aberto/Fechado deve aparecer na tela principal. Fechado em vermelho e Aberto no verde padrão do site."

## User Scenarios & Testing

### User Story 1 - Gerenciar visibilidade de subcategorias e itens (P1)

O administrador acessa o painel de produtos dinâmicos e pode ativar ou inativar subcategorias inteiras ou itens individuais. Ao inativar uma subcategoria, todos os itens dentro dela tornam-se inativos. Ao inativar apenas um item, os demais itens e a subcategoria permanecem inalterados.

**Why this priority**: É a funcionalidade mais complexa das três e afeta diretamente a gestão do cardápio, que é a principal função do admin.

**Independent Test**: Pode ser testado entrando no painel admin, alterando o status de uma subcategoria e verificando que todos os itens foram desativados; depois reativando a subcategoria e confirmando que itens voltaram ao estado anterior.

**Acceptance Scenarios**:

1. **Given** que o admin está no painel de produtos dinâmicos, **When** ele inativa uma subcategoria, **Then** todos os itens daquela subcategoria devem aparecer como inativos.
2. **Given** que uma subcategoria está ativa com itens visíveis, **When** o admin inativa um item específico, **Then** apenas aquele item deve ficar inativo — os demais itens e a subcategoria continuam ativos.
3. **Given** que uma subcategoria foi inativada e depois reativada, **When** o admin reativa a subcategoria, **Then** os itens que estavam inativos apenas por herança da subcategoria devem voltar ao ativo, enquanto itens que foram inativados individualmente devem permanecer inativos.

---

### User Story 2 - Alternar status Aberto/Fechado do estabelecimento (P2)

O administrador acessa admin/configuracoes e alterna o status do estabelecimento entre Aberto e Fechado. Quando Fechado, o cliente visualiza os itens do cardápio mas não consegue enviar pedidos. A página principal exibe o status: Fechado em vermelho, Aberto no verde padrão.

**Why this priority**: Impacta diretamente a experiência do cliente e evita pedidos quando o estabelecimento não está operando.

**Independent Test**: Pode ser testado alternando o status no admin e verificando que o cliente na página principal vê o status correto e, quando fechado, o botão/botão de finalizar pedido não funciona.

**Acceptance Scenarios**:

1. **Given** que o estabelecimento está marcado como Aberto no admin, **When** um cliente acessa a página principal, **Then** deve ver o indicador "Aberto" na cor verde padrão do site.
2. **Given** que o estabelecimento está marcado como Fechado no admin, **When** um cliente acessa a página principal, **Then** deve ver o indicador "Fechado" na cor vermelha e não deve conseguir finalizar pedidos (visualização apenas).
3. **Given** que o estabelecimento está Fechado, **When** o admin alterna para Aberto, **Then** o cliente deve ser capaz de finalizar pedidos e o indicador muda para verde.

---

### User Story 3 - Ativar notificação sonora de novos pedidos (P3)

O administrador acessa admin/configuracoes e ativa ou desativa a notificação sonora através de um botão. Quando ativa, o arquivo pedido.mp3 é reproduzido automaticamente sempre que um novo pedido chegar, desde que a tela de admin esteja aberta no navegador.

**Why this priority**: É um recurso de conveniência que melhora a capacidade de resposta do admin, mas não afeta o funcionamento central do sistema.

**Independent Test**: Pode ser testado ativando a opção no admin e realizando um pedido como cliente — o som deve ser ouvido na tela do admin.

**Acceptance Scenarios**:

1. **Given** que a notificação sonora está ativada no admin/configuracoes, **When** um novo pedido chega, **Then** o arquivo pedido.mp3 deve ser reproduzido no navegador do admin.
2. **Given** que a notificação sonora está desativada, **When** um novo pedido chega, **Then** nenhum som deve ser reproduzido.
3. **Given** que a notificação sonora está ativada mas a tela de admin não está aberta, **When** um novo pedido chega, **Then** o som não deve ser reproduzido.

---

### Edge Cases

- O que acontece ao reativar uma subcategoria que continha itens inativados individualmente? → Os itens inativados individualmente devem permanecer inativos.
- O que acontece se o administrador alterna o status para Fechado enquanto um cliente está finalizando um pedido? → O sistema deve impedir a finalização se o pedido ainda não foi enviado; se já foi enviado, deve ser processado normalmente.
- O que acontece se o arquivo pedido.mp3 estiver ausente ou corrompido? → A notificação deve falhar silenciosamente sem interromper o fluxo do pedido ou causar erros no admin.
- O que acontece se o admin tiver múltiplas abas do painel abertas? → O som deve tocar apenas na aba que detectar o novo pedido primeiro, evitando eco/sobreposição.
- O que acontece se o admin inativar uma subcategoria ou item que está no carrinho de um cliente? → O item deve ser removido do carrinho e o cliente deve receber uma notificação "Item indisponível".
- O que acontece se múltiplos pedidos chegarem simultaneamente com som ativo? → O som deve ser reproduzido para cada novo pedido, mesmo que haja sobreposição de áudios.
- O que acontece se o salvamento de um toggle falhar (ex.: perda de conexão)? → O toggle deve reverter visualmente ao estado anterior e uma mensagem de erro deve ser exibida ao admin.

## Clarifications

### Session 2026-06-29

- Q: Comportamento ao falhar salvamento de toggle → A: Exibir mensagem de erro e reverter o toggle visualmente ao estado anterior
- Q: Persistência da preferência de som entre sessões → A: Salva no servidor e persiste entre sessões do admin
- Q: Comportamento do som em múltiplas abas do admin → A: Tocar apenas na aba que detectar o evento primeiro
- Q: Indicador visual de som ativo no admin → A: Não é necessário — o estado do próprio botão de toggle já é suficiente como feedback visual
- Q: Impacto de inativar subcategoria/item em carrinhos ativos → A: Remover o item do carrinho do cliente e exibir notificação "Item indisponível"

## Requirements

### Functional Requirements

- **FR-001**: O sistema deve permitir que o administrador ative ou inactive uma subcategoria inteira na gestão de produtos dinâmicos.
- **FR-002**: Ao inativar uma subcategoria, todos os itens pertencentes a ela devem ser automaticamente inativados.
- **FR-003**: O sistema deve permitir que o administrador ative ou inactive itens individuais dentro de uma subcategoria, sem afetar o status dos demais itens ou da subcategoria pai.
- **FR-004**: Ao reativar uma subcategoria, os itens que estavam inativos apenas por herança da subcategoria devem ser reativados automaticamente, enquanto itens inativados individualmente devem permanecer inativos.
- **FR-005**: O sistema deve permitir que o administrador alterne o status do estabelecimento entre "Aberto" e "Fechado" via admin/configuracoes.
- **FR-006**: Quando o estabelecimento estiver marcado como "Fechado", o cliente pode visualizar todo o cardápio mas não pode finalizar pedidos.
- **FR-007**: A página principal deve exibir o status do estabelecimento: "Fechado" na cor vermelha e "Aberto" na cor verde padrão do site. O indicador deve ser acompanhado de texto e/ou ícone, não apenas cor.
- **FR-008**: O sistema deve fornecer um botão de alternância (on/off) em admin/configuracoes para ativar ou desativar a notificação sonora de novos pedidos. A preferência deve ser salva no servidor e persistir entre sessões.
- **FR-009**: Quando a notificação sonora estiver ativa, o sistema deve reproduzir o arquivo pedido.mp3 no navegador do administrador sempre que um novo pedido chegar e a tela de admin estiver aberta.
- **FR-010**: Quando a notificação sonora estiver desativada, nenhum som deve ser reproduzido para novos pedidos.
- **FR-011**: A ausência ou corrupção do arquivo pedido.mp3 não deve causar erros no fluxo do admin nem do cliente — a notificação deve falhar silenciosamente.

### Key Entities

- **Subcategoria**: Agrupamento de itens do cardápio. Possui status ativo/inativo que controla a visibilidade de todos os itens filhos.
- **Item**: Produto individual dentro de uma subcategoria. Possui status ativo/inativo que pode ser definido independentemente da subcategoria pai.
- **Estabelecimento**: Entidade com status Aberto/Fechado que determina se clientes podem ou não finalizar pedidos.
- **ConfiguracaoNotificacaoSonora**: Preferência do administrador indicando se o som de novo pedido (pedido.mp3) deve ser reproduzido.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Administrador consegue alternar o status de uma subcategoria ou item em no máximo 2 cliques.
- **SC-002**: Ao inativar uma subcategoria, 100% dos itens filhos refletem o status inativo imediatamente.
- **SC-003**: Cliente é impedido de finalizar pedido em 100% das tentativas quando o estabelecimento está marcado como Fechado.
- **SC-004**: O status Aberto/Fechado aparece na página principal em até 2 segundos após ser alterado no admin.
- **SC-005**: O indicador de status na página principal é legível tanto por cor quanto por texto/ícone (conformidade com acessibilidade).
- **SC-006**: A notificação sonora é reproduzida em até 3 segundos após a chegada de um novo pedido, quando ativada.
- **SC-007**: A ausência do arquivo pedido.mp3 não causa erros visíveis ou interrupções na interface do admin.

## Assumptions

- O arquivo pedido.mp3 será fornecido e hospedado juntamente com os demais assets do projeto.
- A diferenciação entre "item inativado por herança" e "item inativado individualmente" será armazenada no estado interno do sistema (mock/Firebase).
- O sistema de pedidos já possui um mecanismo de detecção de novos pedidos que pode ser estendido para disparar a notificação sonora.
- A alternância entre Aberto/Fechado será aplicada em tempo real na interface do cliente sem necessidade de recarregar a página.
- O comportamento de cliente tentando finalizar pedido durante a transição para Fechado será tratado como "pedido não enviado" (impedido), já que a validação ocorre no momento da finalização.
