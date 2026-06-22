# Pesquisa e Decisões Técnicas: Usuário, Histórico de Pedidos e Perfil de Produtos

## Decisões

### 1. Verificação de Telefone (OTP)

**Decision**: Usar Firebase Authentication com `signInWithPhoneNumber` para envio de OTP via SMS.

**Rationale**:
- Firebase Auth já está no projeto (configurado em `firebase.ts`)
- A Constituição menciona explicitamente "Firebase Authentication (autenticação de administrador e verificação de número de cliente)"
- Não requer backend próprio para envio de SMS
- O usuário é autenticado anonimamente vinculado ao telefone, permitindo associar `uid` do Firebase Auth ao documento em Firestore
- ReCaptcha v2 invisível integrado no fluxo

**Alternatives considered**:
- WhatsApp Business API: Mais caro, requer aprovação Meta, overkill para este escopo
- Serviço de SMS terceiro (Twilio): Requer backend próprio para segurança da API key
- Mock de OTP em dev: Será usado para testes locais, mas produção usa Firebase Auth real

### 2. Estrutura de Dados Cross-Device

**Decision**: Usar `uid` do Firebase Auth como identificador do usuário; número de celular armazenado como campo no documento do Firestore.

**Rationale**:
- Firebase Auth garante unicidade do `uid`
- O número de celular pode ser recuperado do `firebase.User` via `user.phoneNumber`
- Documento em `usuarios/{uid}` contém nome, endereço e telefone
- Pedidos em `pedidos/{pedidoId}` contêm `usuarioId` (referência ao `uid`)
- Permite sincronização cross-device pois o mesmo telefone loga no mesmo `uid`

**Alternatives considered**:
- Telefone como ID do documento: Firebase Auth já gera `uid`; usar telefone como ID duplicaria lógica
- Autenticação custom token: Overkill; Firebase Auth phone é suficiente

### 3. Preenchimento Automático de Endereço

**Decision**: Salvar último endereço usado no documento do usuário (`usuarios/{uid}.endereco`); preencher automaticamente no formulário de delivery.

**Rationale**:
- Simplifica a UX para usuários recorrentes
- Se o usuário alterar o endereço no checkout, o novo endereço sobrescreve o salvo
- Retirada não usa endereço, então apenas nome e telefone são preenchidos

### 4. Paginação do Histórico

**Decision**: Cursor-based pagination com `startAfter` + `limit` do Firestore.

**Rationale**:
- Firestore não suporta offset-based pagination eficiente
- Cursor-based é o padrão recomendado para Firestore
- 5 itens por página como especificado
- Ordenação por `createdAt` descendente

### 5. Repetição de Pedido no Carrinho

**Decision**: Merge dos itens do pedido anterior com o carrinho atual; somar quantidades de produtos duplicados.

**Rationale**:
- Decidido na fase de clarificação (Q4)
- Evita perda de itens que o usuário já havia selecionado
- Produtos removidos do cardápio são filtrados e notificados

### 6. Status do Pedido

**Decision**: Campo `status` em `pedidos` com valores: `recebido`, `em_preparo`, `saiu_para_entrega`, `pronto_para_retirada`, `entregue`, `retirado`, `cancelado`.

**Rationale**:
- Decidido na fase de clarificação (Q2)
- Valores em snake_case para consistência com código existente
- Administrador atualiza via painel admin (feature futura ou manual no Firestore)
- O cliente vê o status em tempo real (onSnapshot opcional)

### 7. Design e Estilo

**Decision**: Reutilizar tokens CSS e componentes visuais existentes (`theme.css`, `EmptyState`, `LoadingState`, `ErrorState` do admin).

**Rationale**:
- Manter consistência visual com o restante do aplicativo
- Reutilizar componentes de estado já existentes (`EmptyState`, `LoadingState`)
- Tailwind CSS com variáveis CSS customizadas (`--color-*`) já estabelecidas
- O usuário solicitou explicitamente manter "design moderno e elegante"
