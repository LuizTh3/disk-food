# Data Model: Refatoração do Fluxo de Pedidos

## Entidades

### Pedido

Entidade central que representa um pedido realizado pelo cliente.

**Fields** (já existentes em `src/types/index.ts:214`):

| Campo | Tipo | Descrição | Mudanças |
|-------|------|-----------|----------|
| `id` | `string` | ID único do pedido | — |
| `usuarioId` | `string` | ID do usuário cliente | — |
| `numeroPedido` | `number?` | Número sequencial visível (#N) | — |
| `itens` | `ItemPedidoFirestore[]` | Itens do pedido | — |
| `subtotal` | `number` | Soma dos itens sem frete | — |
| `taxaEntrega` | `number` | Valor do frete (>= 0) | Restrição: min R$ 0,00 |
| `total` | `number` | Subtotal + taxaEntrega | Recalculado ao editar frete |
| `formaPagamento` | `MetodoPagamento` | Dinheiro, cartão, etc. | — |
| `modalidade` | `TipoPedido` | `delivery` ou `retirada` | — |
| `enderecoEntrega` | `Endereco?` | Endereço para delivery | Exibir `referencia` |
| `status` | `StatusPedido` | Status atual do pedido | — |
| `motivoCancelamento` | `string?` | Motivo do cancelamento | Agora obrigatório no cancelamento |
| `observacoes` | `string?` | Observações do cliente | — |
| `troco` | `string?` | Troco solicitado | — |
| `createdAt` | `Date` | Data/hora de criação | — |
| `updatedAt` | `Date` | Data/hora da última atualização | — |

**Display fields (derivados, não persisted):**

| Campo | Tipo | Origem |
|-------|------|--------|
| `nomeCliente` | `string` | Resolvido de `usuarioId` para exibição no card admin |
| `resumoItens` | `string` | `Nx nome, ...` para card resumido |

### ItemPedidoFirestore

Representa um item dentro do pedido, com suporte a produtos dinâmicos (pai-filho).

**Fields** (já existentes em `src/types/index.ts:196`):

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `produtoId` | `string` | ID do produto |
| `nome` | `string` | Nome do item |
| `nomeVariacao` | `string?` | Variação selecionada |
| `imagemUrl` | `string?` | URL da imagem |
| `precoUnitario` | `number` | Preço por unidade |
| `quantidade` | `number` | Quantidade |
| `precoTotal` | `number` | precoUnitario * quantidade |
| `itensFilhos` | `ItemFilho[]?` | Itens filhos (produtos dinâmicos) |

### ItemFilho (inline em ItemPedidoFirestore)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `itemId` | `string` | ID do item filho |
| `itemNome` | `string` | Nome do item |
| `subcategoriaTitulo` | `string` | Nome da subcategoria |
| `quantidade` | `number` | Quantidade |
| `precoCobrado` | `number` | Valor cobrado (0 para gratuito) |
| `modo` | `'gratuito' \| 'pago'` | Modo de precificação |

### Endereco

**Fields** (já existentes em `src/types/index.ts:169`):

| Campo | Tipo | Descrição | Mudanças |
|-------|------|-----------|----------|
| `logradouro` | `string` | Rua/Avenida | — |
| `numero` | `string` | Número | — |
| `complemento` | `string?` | Complemento | — |
| `bairro` | `string` | Bairro | — |
| `cidade` | `string` | Cidade | — |
| `referencia` | `string?` | Ponto de referência | Já existe, agora exibido no admin |

### StatusPedido

**Type**: `src/types/index.ts:187`
**Valores**:

| Status | Descrição | Cancelável |
|--------|-----------|------------|
| `aguardando` | Pedido recebido, aguardando aceite | ✅ |
| `em_preparo` | Sendo preparado | ✅ |
| `saiu_para_entrega` | Saiu para entrega (delivery) | ✅ |
| `pronto_para_retirada` | Pronto para retirada | ✅ |
| `entregue` | Entregue ao cliente | ❌ |
| `retirado` | Retirado pelo cliente | ❌ |
| `cancelado` | Cancelado | — |

### Máquina de Estados

```
                  ┌──────────┐
                  │aguardando│───→ cancelado
                  └────┬─────┘
                       │ aceitar
                       ▼
                  ┌──────────┐
         ┌────────│em_preparo│────────┐
         │        └──────────┘        │
         │          │                 │
         ▼          ▼                 ▼
  ┌────────────┐ ┌──────────────┐ ┌──────┐
  │saiu_para   │ │pronto_para   │ │cance-│
  │_entrega    │ │_retirada     │ │lado  │
  └─────┬──────┘ └──────┬───────┘ └──────┘
        │               │
        ▼               ▼
   ┌─────────┐   ┌──────────┐
   │entregue │   │retirado  │
   └─────────┘   └──────────┘
```

**Transições permitidas** (service: `pedidoService.atualizarStatus` aceita qualquer StatusPedido):
- `aguardando` → `em_preparo` | `cancelado`
- `em_preparo` → `saiu_para_entrega` | `pronto_para_retirada` | `cancelado`
- `saiu_para_entrega` → `entregue` | `cancelado`
- `pronto_para_retirada` → `retirado` | `cancelado`
- `entregue` → (terminal)
- `retirado` → (terminal)
- `cancelado` → (terminal, "Entrar em contato" reaparece)

## Regras de Validação

### Frete (FR-005)
- Valor mínimo: R$ 0,00
- Valor negativo: rejeitado
- R$ 0,00: exibir "Frete: Grátis"
- Editável apenas quando status = `em_preparo` e modalidade = `delivery`
- Recálculo: `total = subtotal + taxaEntrega`

### Cancelamento (FR-006, FR-007)
- Permitido em todos os status exceto `entregue` e `retirado`
- Motivo: obrigatório (campo de texto livre)
- Sem notificação automática ao cliente
- Botão "Entrar em contato" reaparece após cancelamento

### Telefone (FR-001)
- Formato de exibição: `XX XXXXX-XXXX` (sem parênteses)
- Apenas dígitos, espaços e hífen
- Mínimo 10 dígitos
- Válido tanto para entrada manual quanto preenchimento automático

### WhatsApp Templates (FR-008 a FR-010)
- Contato: termina em `Total: R$X` (sem informações extras)
- Preparo: confirmação + itens + pagamento + endereço + referência
- Entrega: `Oba, [nome]! O seu pedido já saiu para entrega!`
- Retirada: `Oba, [nome]! O seu pedido já está pronto para retirada!`
- Envio via `wa.me` com texto pré-preenchido
