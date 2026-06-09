# Data Contracts: Modal de Finalização de Pedido

**Feature**: 003-modal-finalizacao-pedido
**Date**: 2026-06-08

## Constants

### `/src/constants/config.ts`

```typescript
export const CONFIG = {
  whatsappNumber: '5568999739841',
  pickupAddress: 'Rua das Delícias, 123 - Centro, Rio Branco - AC',
  storeName: 'DiskFood',
  currency: 'BRL',
  locale: 'pt-BR',
  dddDefault: '68',
} as const
```

## Form Data Types

### OrderFormData

```typescript
interface OrderFormData {
  tipoPedido: 'retirada' | 'delivery' | null
  nome: string
  contato: string
  endereco: string
  pontoReferencia: string
  metodoPagamento: 'pix' | 'dinheiro' | 'credito' | 'debito' | null
  troco: string  // string para permitir campo vazio
  observacoes: string
}
```

### ValidationResult

```typescript
interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
}
```

## WhatsApp Message Format

### MessageTemplate

```typescript
interface MessageTemplate {
  header: string        // "🛒 Pedido {storeName}"
  items: string[]       // "- {quantidade}x {nome} - {precoTotal}"
  subtotal: string      // "💰 Subtotal: {subtotal}"
  tipoPedido: string    // "📍 Retirada" ou "📍 Delivery\nEndereço: ..."
  pagamento: string     // "💳 Pagamento: {metodo}" (+ troco se dinheiro)
  cliente: string       // "👤 Nome: {nome}\n📞 Contato: {contato}"
  observacoes: string   // "📝 Obs: {observacoes}" (omitido se vazio)
}
```

### Final Message

```
🛒 Pedido DiskFood

📦 Itens:
- 2x Sorvete de Chocolate - R$ 37,80
- 1x Picolé de Coco - R$ 7,90

💰 Subtotal: R$ 45,70

📍 Delivery
Endereço: Rua das Flores, 123 - Centro
Contato: 68 99999-9999

💳 Pagamento: Dinheiro
Troco para: R$ 50,00

👤 Nome: João Silva
📞 Contato: 68 99999-9999
📝 Obs: Sem açúcar no sorvete
```

## Cart Store Updates

The existing `CartStore` needs to expose:

```typescript
interface CartState {
  itens: ItemCarrinho[]
  adicionar: (itemId: string) => void
  remover: (itemId: string) => void
  limpar: () => void
  obterQuantidade: (itemId: string) => number
  obterItensComDetalhes: (menuItens: ItemCardapio[]) => ItemPedido[]
  subtotal: () => number
}
```

## Validation Rules

| Field | Required | Min Length | Format | Error Message |
|-------|----------|------------|--------|-----------------|
| tipoPedido | yes | - | retirada \| delivery | "Selecione o tipo de pedido" |
| nome | yes | 3 chars | text | "Nome deve ter pelo menos 3 caracteres" |
| contato | yes | 10 digits | `\d{10,}` | "Número inválido" |
| endereco | conditional | 10 chars | text | "Endereço muito curto" |
| metodoPagamento | conditional | - | pix \| dinheiro \| credito \| debito | "Selecione a forma de pagamento" |
| troco | conditional | - | number ≥ subtotal | "Troco deve ser maior ou igual ao subtotal" |

## Data Flow

1. Cart items → `OrderItems` component (read from store)
2. User input → `OrderFormData` (local state via `useOrderForm`)
3. Validation → `ValidationResult` (computed on blur + submit)
4. Submit → `MessageTemplate` → `encodeURIComponent` → `wa.me` URL
5. Post-submit → `limpar()` cart (optional)
