# Data Model: Impressão Térmica de Pedidos

**Feature**: Impressão Térmica de Pedidos  
**Date**: 2026-07-14

## Overview

A funcionalidade de impressão térmica não introduz novas entidades no domínio. Ela consome as estruturas de pedido já existentes, formatando seus dados para exibição em papel térmico de 80mm.

## Existing Entities

### Pedido

Representa o pedido realizado pelo cliente.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Identificador único do pedido |
| `usuarioId` | `string` | Referência ao usuário que realizou o pedido |
| `numeroPedido` | `number` | Número sequencial/exibido do pedido |
| `itens` | `ItemPedidoFirestore[]` | Lista de itens do pedido |
| `subtotal` | `number` | Soma dos itens sem taxa de entrega |
| `taxaEntrega` | `number` | Valor do frete (0 para grátis ou mesa) |
| `total` | `number` | Valor total a pagar |
| `formaPagamento` | `MetodoPagamento` | `pix`, `dinheiro`, `credito` ou `debito` |
| `modalidade` | `TipoPedido` | `mesa` ou `delivery` |
| `mesaId` | `string?` | ID da mesa (quando modalidade = mesa) |
| `mesaIdentificador` | `string?` | Identificador legível da mesa |
| `nomeCliente` | `string?` | Nome do cliente (quando informado) |
| `contato` | `string?` | Telefone do cliente |
| `enderecoEntrega` | `Endereco \| null?` | Endereço de entrega (quando delivery) |
| `status` | `StatusPedido` | Estado atual do pedido |
| `motivoCancelamento` | `string?` | Motivo do cancelamento, se aplicável |
| `observacoes` | `string?` | Observações gerais do pedido |
| `troco` | `string?` | Informação de troco (quando pagamento em dinheiro) |
| `desconto` | `number?` | Valor do desconto aplicado (opcional) |
| `cupom` | `string?` | Código do cupom aplicado (opcional) |
| `createdAt` | `Date` | Data/hora de criação |
| `updatedAt` | `Date` | Data/hora da última atualização |

### ItemPedidoFirestore

Representa um produto dentro de um pedido.

| Field | Type | Description |
|-------|------|-------------|
| `produtoId` | `string` | Identificador do produto |
| `nome` | `string` | Nome do produto |
| `nomeVariacao` | `string?` | Variação selecionada (ex: 300ml, 500ml) |
| `imagemUrl` | `string?` | URL da imagem do produto (não usada na impressão) |
| `precoUnitario` | `number` | Preço unitário do item |
| `precoBase` | `number?` | Preço base antes de adicionais |
| `quantidade` | `number` | Quantidade pedida |
| `precoTotal` | `number` | Preço total do item |
| `itensFilhos` | `object[]?` | Itens dinâmicos/subcategorias selecionadas |

### Endereco

Representa o endereço de entrega.

| Field | Type | Description |
|-------|------|-------------|
| `logradouro` | `string` | Rua/avenida |
| `numero` | `string` | Número |
| `complemento` | `string?` | Complemento |
| `bairro` | `string` | Bairro |
| `cidade` | `string` | Cidade |
| `referencia` | `string?` | Ponto de referência |

## Data Model Changes

Nenhuma alteração no modelo de dados é necessária para esta feature.

A impressão consome os campos já existentes. Caso o projeto futuramente adicione campos de desconto/cupom, eles devem ser incluídos na interface `Pedido` e refletidos automaticamente no componente de impressão.
