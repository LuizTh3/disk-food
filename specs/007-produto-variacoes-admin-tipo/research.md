# Pesquisa e Decisões Técnicas: Variações de Produto e Comportamento por Tipo de Pedido no Admin

**Feature**: `007-produto-variacoes-admin-tipo`

## Decisões Resolvidas

### Formato do `itemId` no carrinho para variações

- **Decisão**: `itemId` composto como `{produtoId}__var_{index}` para variações, e `{produtoId}__base` para preço base (ou simplesmente `{produtoId}` quando não há variação).
- **Racional**: Mantém compatibilidade com o tipo `ItemCarrinho.itemId: string` existente. Fácil de parsear (`split('__')`) quando necessário. Não requer alteração na estrutura do `cartStore`.
- **Alternativas consideradas**:
  - Objeto aninhado `{ produtoId, variacaoIndex }` → Requeria mudança estrutural no `ItemCarrinho` e no `persist` do Zustand.
  - JSON string no `itemId` → Complexo e propenso a erros de parse.

### Estrutura de `Variacao` reutilizada

- **Decisão**: Reutilizar a interface `Variacao` já existente no tipo `Produto` (admin) para o tipo `ItemCardapio` (público).
- **Racional**: Evita duplicação de tipos. A estrutura `{ quantidade: number, unidade: UnidadeMedida, preco: number }` atende perfeitamente ao requisito.
- **Nota**: `temVariacoes` e `variacoes` são opcionais (`?`) em `ItemCardapio` para manter backward compatibility.

### Armazenamento de variação no pedido

- **Decisão**: Adicionar campo opcional `nomeVariacao?: string` em `ItemPedido` e `ItemPedidoFirestore`.
- **Racional**: Mínima alteração na estrutura de pedidos existente. Permite exibir "Produto - Variação" no admin. Não requer migração de dados históricos (campo opcional).

### Comportamento do botão "+" no card

- **Decisão**: Para produtos **com** variações, tanto o botão "+" quanto o clique na foto/nome abrem o `ProductDetailModal`. Para produtos **sem** variações, o botão "+" adiciona direto ao carrinho (comportamento atual), e o clique na foto/nome abre o modal de detalhes.
- **Racional**: Produtos com variações precisam de seleção obrigatória; não faz sentido adicionar direto. Produtos sem variações mantêm a experiência rápida do botão "+".

### Seleção padrão no modal de variações

- **Decisão**: O preço base do produto é sempre apresentado como uma opção selecionável no modal, e está selecionado por padrão quando o modal abre.
- **Racional**: Evita estado de erro (nenhuma opção selecionada). O cliente pode adicionar imediatamente ou trocar para outra variação. Elimina a necessidade de validação de "selecione uma variação".
- **Impacto**: FR-005 original ("não permitir adicionar sem selecionar variação") foi ajustado para "permitir adicionar com preço base selecionado por padrão".
