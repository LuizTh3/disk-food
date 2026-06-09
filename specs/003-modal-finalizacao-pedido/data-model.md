# Data Model: Modal de Finalização de Pedido

**Feature**: 003-modal-finalizacao-pedido
**Date**: 2026-06-08

## Entities

### Pedido

Representa o pedido completo a ser enviado.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| id | string | Sim | ID único do pedido (UUID) |
| itens | ItemPedido[] | Sim | Itens do carrinho |
| subtotal | number | Sim | Soma dos valores (sem taxa) |
| tipoPedido | TipoPedido | Sim | Retirada ou Delivery |
| dadosCliente | DadosCliente | Sim | Nome, contato, etc. |
| pagamento | Pagamento | Sim (se Delivery) | Método e troco |
| observacoes | string | Não | Observações gerais |
| dataCriacao | Date | Sim | Data/hora do pedido |

### ItemPedido

Item incluído no pedido.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| itemId | string | Sim | Referência ao ItemCardapio |
| nome | string | Sim | Nome do item no momento do pedido |
| precoUnitario | number | Sim | Preço unitário no momento do pedido |
| quantidade | number | Sim | Quantidade selecionada |
| precoTotal | number | Sim | precoUnitario × quantidade |

### TipoPedido

Enumeração do tipo de entrega.

```typescript
type TipoPedido = 'retirada' | 'delivery'
```

### DadosCliente

Informações do cliente para contato/entrega.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| nome | string | Sim | Nome do cliente (≥ 3 chars) |
| contato | string | Sim | Número de telefone (≥ 10 dígitos) |
| endereco | string | Não (Sim se Delivery) | Endereço completo (≥ 10 chars) |
| pontoReferencia | string | Não | Ponto de referência |

### Pagamento

Informações de pagamento para delivery.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| metodo | MetodoPagamento | Sim | Pix, Dinheiro, Crédito, Débito |
| troco | number | Não | Valor do troco (≥ subtotal se preenchido) |

### MetodoPagamento

Enumeração dos métodos de pagamento.

```typescript
type MetodoPagamento = 'pix' | 'dinheiro' | 'credito' | 'debito'
```

## Validation Rules

- **Itens**: mínimo 1 item no pedido
- **Nome**: ≥ 3 caracteres
- **Contato**: ≥ 10 dígitos numéricos (após remover máscara)
- **Endereço**: ≥ 10 caracteres (obrigatório apenas se Delivery)
- **Pagamento**: obrigatório apenas se Delivery
- **Troco**: se preenchido, deve ser numérico e ≥ subtotal
- **TipoPedido**: obrigatório, não pode ser null

## State Transitions

1. Carrinho vazio → Adicionar itens → Carrinho com itens → Modal pode abrir
2. Modal aberto → Preencher dados → Validação passa → Botão habilitado
3. Botão habilitado → Clicar enviar → Abrir WhatsApp → Limpar carrinho (opcional)
4. Mudar tipo de pedido → Limpar dados específicos do tipo anterior

## Mock Data / Configuração

```typescript
// src/constants/config.ts
export const CONFIG = {
  whatsappNumber: '5568999739841',
  pickupAddress: 'Rua das Delícias, 123 - Centro, Rio Branco - AC',
  storeName: 'DiskFood',
  currency: 'BRL',
  locale: 'pt-BR',
} as const
```

## Future Migration (Firebase)

- `Pedido` → coleção `orders`
- `ItemPedido` → subcoleção `orderItems` de `orders`
- `DadosCliente` → embutido em `orders`
- `Pagamento` → embutido em `orders`
