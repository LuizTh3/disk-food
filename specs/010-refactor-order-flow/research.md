# Research Report: Refatoração do Fluxo de Pedidos

## Overview

Research conducted on 2026-06-22 to resolve technical unknowns for the order flow refactor feature (specs/010-refactor-order-flow/spec.md).

## Unknowns Resolved

### 1. Existing Component Architecture

**Decision**: Manter estrutura existente com modificações diretas nos componentes atuais.

**Rationale**: Os componentes `AdminPedidoCard`, `AdminPedidoModal`, `AdminPedidosPage` e `useAdminPedidos` já implementam o essencial. Não há necessidade de reescrita — apenas extensão para adicionar nome do cliente (buscar de `usuarioId`), exibição de filhos de produtos dinâmicos e ponto de referência.

**Alternatives considered**: Criar componentes do zero. Rejeitado pois aumentaria complexidade sem benefício (a estrutura de dados e lógica de negócio já é a correta).

### 2. WhatsApp Template Strategy

**Decision**: Modificar as 4 funções em `src/utils/adminWhatsApp.ts` mantendo a estrutura de `gerarUrlWhatsApp`.

**Rationale**: O mecanismo de envio via `wa.me` já está implementado e funcional. Apenas os templates de mensagem precisam ser reformulados conforme FR-008 a FR-010. A função `gerarUrlWhatsApp` aceita o telefone do cliente e o texto, codificando para URL.

**Alternatives considered**: Criar hook separado `useWhatsAppTemplate.ts`. Desnecessário — `adminWhatsApp.ts` já serve como utilidade separada da UI. A manutenção em um único arquivo é suficiente.

### 3. Freight Editing Flow

**Decision**: Adicionar modo de edição de frete quando status = `em_preparo`, reutilizando `pedidoService.atualizarTaxaEntrega()`.

**Rationale**: O serviço `atualizarTaxaEntrega` já atualiza o frete e recalcula o total. A UI atual só expõe isso no momento do aceite (`aguardando`). Basta adicionar um modo de edição (input + botão salvar) no `AdminPedidoModal` quando status for `em_preparo` e modalidade for delivery.

**Alternatives considered**: Componente separado `FreightEditor.tsx`. Seria uma boa separação de responsabilidades, mas a edição é simples (um input + botão), portanto pode ser inline no modal ou em um pequeno subcomponente.

### 4. Cancelamento em Múltiplos Status

**Decision**: Exibir botão "Cancelar" em todos os status exceto `entregue` e `retirado`; motivo obrigatório; após cancelamento botão "Entrar em contato" retorna.

**Rationale**: O serviço `atualizarStatus` no `pedidoService.ts` aceita qualquer `StatusPedido` → `cancelado` sem restrições. A limitação atual é exclusivamente na UI. Basta alterar a lógica de exibição condicional no `AdminPedidoModal`.

**Alternatives considered**: Validar no backend/service. O service já não valida, então não há necessidade de mudança no service.

### 5. Phone Format without Parentheses

**Decision**: Modificar `aplicarMascaraTelefone` em `src/utils/formatters.ts` para formato `XX XXXXX-XXXX` e atualizar `maxLength` nos inputs.

**Rationale**: Mudança puramente de formatação. A função `extrairDigitosTelefone` permanece igual. `validarContato` em `validators.ts` não precisa mudar (já valida apenas dígitos >= 10).

**Alternatives considered**: Mascara customizada no input. Manter centralizado em `formatters.ts` é consistente com o padrão do projeto.

### 6. Ponto de Referência no Admin

**Decision**: Adicionar exibição de `enderecoEntrega.referencia` no `AdminPedidoModal` abaixo dos campos de endereço existentes.

**Rationale**: O campo `referencia` já existe no tipo `Endereco` e já é salvo no pedido. Apenas não é exibido no modal do admin. A exibição já funciona no `OrderDetail.tsx` (cliente).

### 7. Nome do Cliente no Card

**Decision**: Adicionar busca do nome do cliente a partir do `usuarioId` no pedido, ou usar dados inline já presentes no pedido.

**Rationale**: O campo `usuarioId` existe no tipo `Pedido`. É necessário carregar o perfil do usuário para exibir o nome. Alternativamente, armazenar o nome do cliente no próprio pedido no momento da criação.

**Alternatives considered**: Armazenar `nomeCliente` no pedido. Seria mais performático (evita lookup), mas foge do schema atual. Manter lookup via `usuarioId` é mais consistente com a arquitetura Firestore preparada.

### 8. Test Strategy

**Decision**: Criar testes unitários com vitest + @testing-library/react para os novos componentes (CancelOrderModal, FreightEditor) e modificações principais (AdminPedidoCard, AdminPedidoModal, formatters, adminWhatsApp).

**Rationale**: O projeto já tem vitest configurado com jsdom e @testing-library/jest-dom. Não há testes existentes, então criar para as novas funcionalidades é o mínimo para garantir qualidade.

**Alternatives considered**: Não criar testes. Rejeitado — sem testes não há garantia de que as mudanças não quebram funcionalidades existentes.

## Technology-Specific Notes

### Firebase Firestore
- Tipo `Timestamp` do Firestore → `Date` no frontend: usar `.toDate()` ou serializar como string ISO
- `addDoc` rejeita campos `undefined` — usar spread condicional (padrão já estabelecido no projeto)

### Zustand
- Store pattern já estabelecido: `cartStore.ts`, `orderStore.ts` (provavelmente existe ou será criado)
- Ações assíncronas com Firebase podem usar `async/await` diretamente nos stores

### Tailwind CSS
- Componentes já usam classes utilitárias Tailwind
- Responsividade: usar `max-w-lg mx-auto` para mobile-first com centralização em desktop
- Botões: padrão com `bg-* text-white px-4 py-2 rounded-lg`
- Modal: `fixed inset-0 z-50 bg-black/50 backdrop-blur-sm`
