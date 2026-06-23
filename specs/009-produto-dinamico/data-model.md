# Data Model: Produto Dinâmico

## Entidades

### Produto (estendido)

O tipo `Produto` existente é estendido para suportar produtos dinâmicos.

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | `string` | Sim | Identificador único |
| `nome` | `string` | Sim | Nome do produto |
| `descricao` | `string?` | Não | Descrição opcional |
| `categoriaId` | `string` | Sim | Referência à categoria |
| `tipo` | `'simples' \| 'variacoes' \| 'dinamico'` | Sim | Substitui `temVariacoes` (booleano) |
| `precoUnico` | `number?` | Condicional | Obrigatório se `tipo === 'simples'` |
| `variacoes` | `Variacao[]` | Condicional | Obrigatório se `tipo === 'variacoes'` |
| `subcategorias` | `Subcategoria[]` | Condicional | Obrigatório se `tipo === 'dinamico'` |
| `imagemUrl` | `string?` | Não | URL da imagem no Cloudinary |
| `ativo` | `boolean` | Sim | Se o produto é exibido no cardápio |
| `createdAt` | `Date` | Sim | Data de criação |
| `updatedAt` | `Date` | Sim | Data da última atualização |

**Regra de validação**: `temVariacoes` é mantido como campo computado (getter): `temVariacoes === (tipo === 'variacoes')`. O campo `precoUnico` e `variacoes` são mutuamente exclusivos com `subcategorias`.

### Subcategoria

Agrupamento de itens selecionáveis dentro de um produto dinâmico.

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | `string` | Sim | Identificador único (gerado com crypto.randomUUID) |
| `titulo` | `string` | Sim | Nome visível da subcategoria (ex.: "Sabores") |
| `modo` | `'gratuito' \| 'pago' \| 'dinamico'` | Sim | Modo de precificação |
| `limite` | `number` | Sim | Limite máximo de seleção (0 = bloqueado) |
| `itens` | `SubcategoriaItem[]` | Sim | Lista de itens da subcategoria (mínimo 0) |
| `ordem` | `number` | Sim | Posição na ordenação |

**Regras de validação**:
- `limite` deve ser >= 0.
- Se `limite` for 0, a subcategoria fica bloqueada (itens visíveis mas não selecionáveis).
- Se `limite` for maior que a quantidade de itens, o limite efetivo é o número de itens.

### SubcategoriaItem

Item selecionável dentro de uma subcategoria.

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | `string` | Sim | Identificador único |
| `nome` | `string` | Sim | Nome do item (ex.: "Maracujá") |
| `valor` | `number` | Sim | Valor em R$ (0 = gratuito) |
| `ordem` | `number` | Sim | Posição na ordenação |

**Regra de validação**: `valor` deve ser >= 0. Se 0 ou null, o item é gratuito em qualquer modo.

### SelecaoDinamicaCarrinho

Representa UMA linha de item filho no carrinho (para um produto dinâmico).

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `grupoId` | `string` | Sim | Identificador do grupo pai (mesmo para todos os itens da mesma instância do produto) |
| `produtoId` | `string` | Sim | ID do produto dinâmico pai |
| `subcategoriaId` | `string` | Sim | ID da subcategoria |
| `subcategoriaTitulo` | `string` | Sim | Título da subcategoria para exibição |
| `itemId` | `string` | Sim | ID do item selecionado |
| `itemNome` | `string` | Sim | Nome do item para exibição |
| `quantidade` | `number` | Sim | Quantidade selecionada |
| `precoCobrado` | `number` | Sim | Preço individual cobrado (0 = gratuito) |
| `modo` | `'gratuito' \| 'pago' \| 'dinamico'` | Sim | Modo vigente no momento da seleção |

**Regra**: O `grupoId` é gerado no momento da adição ao carrinho (ex.: `dinamico_<produtoId>_<timestamp>`). Itens do mesmo grupo compartilham o mesmo `grupoId`.

### ItemCarrinho (estendido)

O tipo `ItemCarrinho` existente é estendido para suportar produtos dinâmicos:

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `itemId` | `string` | Sim | ID do item (ou ID composto para variações) |
| `quantidade` | `number` | Sim | Quantidade |
| `nomeVariacao` | `string?` | Não | Nome da variação (existente) |
| `precoUnitario` | `number?` | Não | Preço unitário (existente) |
| `grupoId` | `string?` | Não | Grupo pai (novo — apenas para itens de produto dinâmico) |
| `ehPaiDinamico` | `boolean?` | Não | Se é o item pai do grupo dinâmico |
| `itensFilhos` | `SelecaoDinamicaCarrinho[]?` | Não | Lista de itens filhos (apenas no pai) |

## Relacionamentos

```text
Produto (tipo='dinamico')
 └── subcategorias: Subcategoria[]
      └── itens: SubcategoriaItem[]

Carrinho (por grupo)
 ├── ItemPai (ehPaiDinamico=true, grupoId=X)
 │    ├── produtoId
 │    ├── valorBase (precoUnico)
 │    └── totalGrupo (calculado = valorBase + Σ filhos)
 └── ItensFilhos (grupoId=X)
      └── cada SelecaoDinamicaCarrinho
```

## Mock Data

```typescript
const produtoDinamicoMock: Produto = {
  id: 'prod-dinamico-001',
  nome: '2 Bolas',
  descricao: 'Escolha seus sabores favoritos',
  categoriaId: 'cat-001',
  tipo: 'dinamico',
  precoUnico: 5.00,
  subcategorias: [
    {
      id: 'sub-001',
      titulo: 'Sabores',
      modo: 'gratuito',
      limite: 2,
      ordem: 0,
      itens: [
        { id: 'item-001', nome: 'Maracujá', valor: 0, ordem: 0 },
        { id: 'item-002', nome: 'Morango', valor: 0, ordem: 1 },
        { id: 'item-003', nome: 'Buriti', valor: 0, ordem: 2 },
        { id: 'item-004', nome: 'Cupuaçu', valor: 0, ordem: 3 },
      ],
    },
    {
      id: 'sub-002',
      titulo: 'Itens Adicionais',
      modo: 'dinamico',
      limite: 2,
      ordem: 1,
      itens: [
        { id: 'item-005', nome: 'Calda de Chocolate', valor: 2.00, ordem: 0 },
        { id: 'item-006', nome: 'Jujuba', valor: 1.50, ordem: 1 },
        { id: 'item-007', nome: 'Flocos', valor: 1.00, ordem: 2 },
      ],
    },
  ],
  ativo: true,
  createdAt: new Date(),
  updatedAt: new Date(),
}
```
