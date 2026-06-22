# Modelo de Dados: Variações de Produto e Comportamento por Tipo de Pedido no Admin

**Feature**: `007-produto-variacoes-admin-tipo`

## Entidades Atualizadas

### ItemCardapio (Interface Pública)

Representa um produto no cardápio do cliente.

```typescript
interface ItemCardapio {
  id: string
  categoriaId: string
  nome: string
  descricao?: string
  preco: number              // preco base; usado quando nao ha variacoes ou como opcao padrao
  imagem?: string
  disponivel: boolean
  temVariacoes?: boolean     // NOVO: indica se o produto possui variacoes
  variacoes?: Variacao[]     // NOVO: lista de variacoes disponiveis
}
```

**Regras de validação**:
- Se `temVariacoes === true`, então `variacoes` deve existir e ter `length > 0`.
- Se `temVariacoes === false` ou undefined, `variacoes` é ignorado.
- `preco` sempre existe e representa o preço base (opção padrão quando há variações).

### Variacao (Reutilizado do tipo admin)

```typescript
interface Variacao {
  quantidade: number
  unidade: 'ml' | 'g' | 'mg' | 'L' | 'unidade' | 'bolas'
  preco: number
}
```

**Representação textual no UI**: `{quantidade}{unidade}` (ex: "500ml", "1L", "2bolas").

### ItemCarrinho (Carrinho do Cliente)

```typescript
interface ItemCarrinho {
  itemId: string             // produtoId (sem variacao) ou produtoId__var_{index} (com variacao)
  quantidade: number
  nomeVariacao?: string      // NOVO: texto exibido no carrinho (ex: "500ml")
  precoUnitario?: number     // NOVO: preco da variacao (ou preco base); facilita subtotal sem lookup
}
```

**Regras de identidade**:
- Dois itens com mesmo `itemId` são considerados o mesmo item (quantidades somam).
- `itemId` sem sufixo `__var_` representa preço base.

### ItemPedido (Item no Pedido - Runtime)

```typescript
interface ItemPedido {
  itemId: string
  nome: string
  nomeVariacao?: string      // NOVO
  precoUnitario: number
  quantidade: number
  precoTotal: number
}
```

### ItemPedidoFirestore (Persistência)

```typescript
interface ItemPedidoFirestore {
  produtoId: string
  nome: string
  nomeVariacao?: string      // NOVO
  imagemUrl?: string
  precoUnitario: number
  quantidade: number
  precoTotal: number
}
```

## Mapeamento de IDs

| Contexto | Formato `itemId` | Exemplo |
|----------|------------------|---------|
| Carrinho, preço base | `{produtoId}` | `abc123` |
| Carrinho, variação index 0 | `{produtoId}__var_0` | `abc123__var_0` |
| Carrinho, variação index 1 | `{produtoId}__var_1` | `abc123__var_1` |
| Pedido (Firestore) | `produtoId` (campo separado) | `produtoId: 'abc123'` |

**Nota**: O campo `produtoId` em `ItemPedidoFirestore` armazena apenas o ID original do produto, sem o sufixo de variação. O `nomeVariacao` armazena a representação textual.

## Estado e Transições (Admin)

### Pedido tipo "delivery"

```
aguardando → em_preparo → saiu_para_entrega → entregue
       ↓
   cancelado
```

### Pedido tipo "retirada"

```
aguardando → em_preparo → pronto_para_retirada → retirado
       ↓
   cancelado
```

**Regras de transição**:
- `aguardando` → `em_preparo`: para `delivery`, solicita frete; para `retirada`, aceita direto (frete = 0).
- `em_preparo` → `saiu_para_entrega` / `pronto_para_retirada`: abre WhatsApp do cliente.
- `saiu_para_entrega` / `pronto_para_retirada` → `entregue` / `retirado`: não abre WhatsApp.

## Campos Condicionais no Admin

| Campo | Delivery | Retirada |
|-------|----------|----------|
| Exibe "Frete" no modal | Sim | Não |
| Input de frete ao aceitar | Sim (opcional) | Não |
| Total calculado | subtotal + taxaEntrega | subtotal |
| Label botão em_preparo | "Enviar para entrega" | "Pronto para retirada" |
| Label botão finalização | "Finalizar entrega" | "Finalizar retirada" |
| Mensagem WhatsApp intermediária | "saiu para entrega" | "pronto para retirada" |
| Status final | `entregue` | `retirado` |
