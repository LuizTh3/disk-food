# Contrato de Serviço: Carrinho e Pedidos com Variações

**Feature**: `007-produto-variacoes-admin-tipo`

## CartStore (Zustand)

### Estado

```typescript
interface CartState {
  itens: ItemCarrinho[]
}
```

### Ações

#### `adicionar`

```typescript
adicionar(
  itemId: string,           // produtoId ou produtoId__var_{index}
  quantidade: number,       // quantidade a adicionar (geralmente 1, mas modal pode enviar >1)
  nomeVariacao?: string,    // texto da variacao (ex: "500ml")
  precoUnitario?: number    // preco da opcao selecionada
): void
```

**Comportamento**:
- Busca item com mesmo `itemId` na lista.
- Se existe: soma `quantidade` ao existente.
- Se não existe: insere novo `ItemCarrinho` com todos os campos.

#### `remover`

```typescript
remover(itemId: string): void
```

**Comportamento** (inalterado):
- Decrementa quantidade em 1.
- Se quantidade atinge 0, remove item da lista.

#### `subtotal`

```typescript
subtotal(menuItens: ItemCardapio[]): number
```

**Comportamento atualizado**:
- Para cada `ItemCarrinho`:
  - Se `precoUnitario` existe, usa ele.
  - Se não, faz lookup em `menuItens` pelo `produtoId` (extrai ID base do `itemId` se necessário).
- Soma: `precoUnitario * quantidade`.

#### `obterItensComDetalhes`

```typescript
obterItensComDetalhes(menuItens: ItemCardapio[]): ItemPedido[]
```

**Comportamento atualizado**:
- Para cada `ItemCarrinho`, resolve `nome` via lookup em `menuItens`.
- Retorna `ItemPedido` com campo `nomeVariacao` preenchido quando existente.
- `precoUnitario` vem do `ItemCarrinho` (fallback para `menuItens`).

#### `obterQuantidade`

```typescript
obterQuantidade(itemId: string): number
```

**Comportamento** (inalterado):
- Retorna quantidade do item com `itemId` exato.

---

## PedidoService (Firebase Firestore)

### `atualizarTaxaEntrega`

```typescript
async atualizarTaxaEntrega(pedidoId: string, taxaEntrega: number): Promise<void>
```

**Comportamento atualizado**:
- Busca pedido no Firestore.
- Se `modalidade === 'retirada'`: ignora chamada (não altera frete; defesa em profundidade).
- Se `modalidade === 'delivery'`: recalcula `total = subtotal + taxaEntrega` e atualiza.

### `atualizarStatus`

```typescript
async atualizarStatus(
  pedidoId: string,
  status: StatusPedido,
  dados?: { taxaEntrega?: number; total?: number; motivoCancelamento?: string }
): Promise<void>
```

**Comportamento** (inalterado na assinatura):
- Atualiza `status` e `updatedAt`.
- Aplica campos opcionais se fornecidos.

---

## AdminWhatsApp (Utilitários)

### `gerarMensagemRecebimento`

**Comportamento atualizado**:
- Se `pedido.modalidade === 'retirada'`: omitir linha "Frete" da mensagem.
- Se `pedido.modalidade === 'delivery'`: manter linha "Frete" (Grátis ou valor).

### `gerarMensagemRetirada` (NOVO)

```typescript
export function gerarMensagemRetirada(pedido: Pedido, nomeCliente: string): string
```

**Template**:
```
Ola, {nomeCliente}!

Seu pedido #{numeroPedido} está pronto para retirada.

Itens:
{formatarItens(pedido)}

Total: R$ {total}

Obrigado pela preferencia!
```

### `gerarMensagemEntrega`

**Comportamento** (inalterado):
- Mensagem: "Seu pedido #{numeroPedido} saiu para entrega."
