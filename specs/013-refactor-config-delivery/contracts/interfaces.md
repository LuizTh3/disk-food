# Interface Contracts: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Date**: 2026-06-25

## 1. Order Service Contract

### Order State Transitions

```typescript
// Estados válidos para pedidos delivery
type OrderDeliveryState =
  | 'frete_definido'
  | 'aguardando_confirmacao'
  | 'em_preparo'
  | 'em_entrega'
  | 'concluido'
  | 'cancelado';

// Ações que o administrador pode executar em cada estado
type OrderAction =
  | 'enviar_whatsapp'
  | 'editar_frete'
  | 'cancelar'
  | 'confirmar_pedido'
  | 'contatar_cliente'
  | 'enviar_entrega'
  | 'finalizar';

// Mapeamento de estado → ações disponíveis
const stateActions: Record<OrderDeliveryState, OrderAction[]> = {
  frete_definido: ['enviar_whatsapp', 'editar_frete', 'cancelar'],
  aguardando_confirmacao: ['confirmar_pedido', 'cancelar', 'contatar_cliente', 'enviar_whatsapp'],
  em_preparo: ['enviar_entrega', 'cancelar', 'contatar_cliente'],
  em_entrega: ['finalizar', 'cancelar'],
  concluido: [],
  cancelado: [],
};

// Transições que exigem motivo obrigatório
const transitionsRequiringReason: Array<{ from: OrderDeliveryState; action: OrderAction }> = [
  { from: 'aguardando_confirmacao', action: 'confirmar_pedido' },
  { from: 'em_preparo', action: 'enviar_entrega' },
  { from: 'em_entrega', action: 'finalizar' },
  { from: 'frete_definido', action: 'cancelar' },
  { from: 'aguardando_confirmacao', action: 'cancelar' },
  { from: 'em_preparo', action: 'cancelar' },
  { from: 'em_entrega', action: 'cancelar' },
];
```

### Order Transition Payload

```typescript
interface OrderTransitionPayload {
  orderId: string;
  action: OrderAction;
  reason: string; // obrigatório para transições em transitionsRequiringReason
  newFrete?: number; // apenas para action = 'editar_frete'
}

interface OrderTransitionResult {
  success: boolean;
  newState?: OrderDeliveryState;
  error?: string;
}
```

## 2. Configuration Service Contract

### Establishment Configuration

```typescript
interface EstablishmentConfig {
  id: string;
  nome: string;
  endereco: string;
  telefone: string;
  horarioFuncionamento: string;
  logoUrl: string | null;
}

interface EstablishmentConfigUpdatePayload {
  nome?: string;
  endereco?: string;
  telefone?: string;
  horarioFuncionamento?: string;
  logoUrl?: string | null;
}

interface EstablishmentConfigUpdateResult {
  success: boolean;
  error?: string;
}
```

### Admin Password Reset

```typescript
interface PasswordResetPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface PasswordResetResult {
  success: boolean;
  error?: 'auth/wrong-password' | 'auth/weak-password' | 'passwords-dont-match' | 'invalid-format' | string;
}

// Validação local (antes de chamar Firebase)
function validatePasswordReset(payload: PasswordResetPayload): {
  valid: boolean;
  error?: string;
} {
  if (payload.newPassword !== payload.confirmPassword) {
    return { valid: false, error: 'passwords-dont-match' };
  }
  if (payload.newPassword.length < 6) {
    return { valid: false, error: 'invalid-format' };
  }
  if (!/[a-zA-Z]/.test(payload.newPassword) || !/[0-9]/.test(payload.newPassword)) {
    return { valid: false, error: 'invalid-format' };
  }
  return { valid: true };
}
```

## 3. WhatsApp Integration Contract

```typescript
interface WhatsAppContactPayload {
  phoneNumber: string;
  messageTemplate: string;
  orderId?: string;
}

// Abre o WhatsApp com mensagem pré-formatada
function openWhatsApp(payload: WhatsAppContactPayload): void {
  const encodedMessage = encodeURIComponent(payload.messageTemplate);
  window.open(`https://wa.me/${payload.phoneNumber}?text=${encodedMessage}`, '_blank');
}

// Quando cliente não tem WhatsApp
interface NoWhatsAppScreenData {
  clientName: string;
  phoneNumber: string;
}
```

## 4. Product Image Contract

```typescript
interface ProductImageContract {
  // Produto no catálogo
  productId: string;
  imageUrl: string | null;
  
  // Item no histórico de pedido
  orderItem: {
    productId: string;
    // imagem coletada dinamicamente do catálogo no momento da renderização
    resolvedImageUrl: string | null;
  };
}
```

## 5. Migration Mapping Contract

```typescript
// Mapeamento de estados antigos para novos
const legacyStateMapping: Record<string, OrderDeliveryState> = {
  'recebido': 'frete_definido',
  'confirmado': 'em_preparo',
  'em_preparo': 'em_preparo',
  'saiu_entrega': 'em_entrega',
  'entregue': 'concluido',
  'cancelado': 'cancelado',
};
```
