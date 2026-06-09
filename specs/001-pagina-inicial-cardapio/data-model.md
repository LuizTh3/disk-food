# Data Model: Página Inicial do Cardápio

**Feature**: 001-pagina-inicial-cardapio
**Date**: 2026-06-08

## Entities

### Estabelecimento

Representa o negócio exibido no header.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| id | string | Sim | Identificador único |
| nome | string | Sim | Nome do estabelecimento (título do header) |
| subtitulo | string | Sim | Slogan ou descrição curta |
| imagemPerfil | string | Sim | URL da imagem de perfil (placeholder se falhar) |
| horarioFuncionamento | string | Sim | Texto descritivo de horário (ex.: "Seg-Dom: 10h às 22h") |
| informacoes | string | Não | Informações adicionais (endereço, telefone) exibidas no modal |

### Categoria

Agrupamento de itens do cardápio.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| id | string | Sim | Identificador único (slug) |
| nome | string | Sim | Nome exibido na tag (ex.: "Sorvetes") |
| ordem | number | Sim | Ordem de exibição na lista |

### ItemCardapio

Produto disponível para pedido.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| id | string | Sim | Identificador único |
| categoriaId | string | Sim | Referência à Categoria |
| nome | string | Sim | Nome do produto |
| descricao | string | Não | Descrição curta |
| preco | number | Sim | Preço unitário (BRL) |
| imagem | string | Não | URL da imagem do produto |
| disponivel | boolean | Sim | Indica se o item está disponível |

### ItemCarrinho

Item adicionado ao carrinho.

| Atributo | Tipo | Obrigatório | Descrição |
|----------|------|-------------|-----------|
| itemId | string | Sim | Referência ao ItemCardapio |
| quantidade | number | Sim | Quantidade selecionada (≥ 1) |

## Relationships

- **Estabelecimento** (1) → **Categoria** (N): Um estabelecimento possui várias categorias
- **Categoria** (1) → **ItemCardapio** (N): Uma categoria contém vários itens
- **ItemCardapio** (1) → **ItemCarrinho** (0..1): Um item pode estar no carrinho (ou não)

## Validation Rules

- `preco` deve ser maior que 0
- `quantidade` em ItemCarrinho deve ser ≥ 1
- `categoriaId` em ItemCardapio deve referenciar uma Categoria existente
- Categorias sem itens disponíveis são ocultadas da UI

## State Transitions

- Carrinho vazio → Item adicionado (ícone flutuante aparece)
- Quantidade ≥ 1 → Botão "-" visível
- Quantidade = 0 → Item removido do carrinho; se carrinho vazio, ícone oculto

## Mock Data Structure

```json
{
  "estabelecimento": { /* Estabelecimento */ },
  "categorias": [ /* Categoria[] */ ],
  "itens": [ /* ItemCardapio[] */ ]
}
```

## Future Migration (Firebase)

- `Estabelecimento` → coleção `stores`
- `Categoria` → subcoleção `categories` de `stores`
- `ItemCardapio` → subcoleção `items` de `categories`
- `ItemCarrinho` → mantido em `localStorage` (cliente) ou subcoleção `carts` (se autenticado)
