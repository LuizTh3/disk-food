# Data Model: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Date**: 2026-06-25

## Entities

### Pedido (Order)

Representa um pedido no sistema.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Identificador único do pedido |
| tipo | `'delivery'` \| `'retirada'` | Modalidade do pedido |
| estado | string | Estado atual do pedido (veja State Machine abaixo) |
| cliente | Cliente | Dados do cliente |
| itens | ItemDePedido[] | Lista de itens comprados |
| frete | number \| null | Valor do frete (delivery apenas) |
| motivoTransicao | string \| null | Moto da última transição de estado |
| historicoEstados | HistoricoEstado[] | Log de todas as transições de estado |
| criadoEm | Timestamp | Data de criação |
| atualizadoEm | Timestamp | Data da última atualização |

### State Machine - Pedido Delivery

```
NOVO → DEFINIR_FRETE → "Frete Definido"
"Frete Definido" → ENVIAR_WHATSAPP → "Aguardando Confirmação"
"Frete Definido" → EDITAR_FRETE → "Frete Definido" (atualiza valor)
"Frete Definido" → CANCELAR → "Cancelado"
"Aguardando Confirmação" → CONFIRMAR_PEDIDO → "Em Preparo"
"Aguardando Confirmação" → CANCELAR → "Cancelado"
"Aguardando Confirmação" → CONTATAR_CLIENTE → (abre WhatsApp)
"Em Preparo" → ENVIAR_ENTREGA → "Em Entrega"
"Em Preparo" → CANCELAR → "Cancelado"
"Em Preparo" → CONTATAR_CLIENTE → (abre WhatsApp)
"Em Entrega" → FINALIZAR → "Concluído"
"Em Entrega" → CANCELAR → "Cancelado"
```

**Nota**: A transição `ENVIAR_WHATSAPP` não altera o estado formalmente; adiciona o botão "Confirmar Pedido" à UI.

### Cliente

| Field | Type | Description |
|-------|------|-------------|
| nome | string | Nome do cliente |
| telefone | string | Número de telefone (com DDD) |
| whatsapp | string \| null | Número do WhatsApp (pode ser igual ao telefone ou null) |

### ItemDePedido

| Field | Type | Description |
|-------|------|-------------|
| produtoId | string | ID do produto no catálogo |
| nome | string | Nome do produto (snapshot no momento do pedido) |
| quantidade | number | Quantidade comprada |
| precoUnitario | number | Preço unitário no momento do pedido |
| imagemUrl | string \| null | URL da imagem do produto (coletada no histórico) |

### HistoricoEstado

| Field | Type | Description |
|-------|------|-------------|
| de | string | Estado anterior |
| para | string | Novo estado |
| motivo | string | Motivo informado pelo administrador |
| timestamp | Timestamp | Data/hora da transição |

### ConfiguracaoEstabelecimento

| Field | Type | Description |
|-------|------|-------------|
| id | string | Identificador fixo (ex: `default`) |
| nome | string | Nome do estabelecimento |
| endereco | string | Endereço completo |
| telefone | string | Telefone de contato |
| horarioFuncionamento | string | Horário de funcionamento (texto livre) |
| logoUrl | string \| null | URL do logo no Cloudinary |

### CredencialAdministrativa

Gerenciada pelo Firebase Authentication.

| Field | Type | Description |
|-------|------|-------------|
| email | string | `admin@frutos.com` (fixo) |
| senha | string | Gerenciada pelo Firebase Auth |

## Validation Rules

1. **Pedido Delivery**: frete obrigatório e >= 0 quando tipo = 'delivery'.
2. **Transição de Estado**: motivo obrigatório (não vazio, mínimo 3 caracteres) para transições que avançam ou cancelam.
3. **Senha Administrativa**: mínimo 6 caracteres, pelo menos 1 letra e 1 número.
4. **Confirmação de Senha**: nova senha e confirmação devem ser idênticas.
5. **Senha Atual**: deve ser validada via Firebase Auth antes de permitir alteração.

## Relationships

- Um **Pedido** pertence a um **Cliente** (1:1).
- Um **Pedido** contém muitos **ItemDePedido** (1:N).
- Um **Pedido** contém muitos **HistoricoEstado** (1:N).
- Um **ItemDePedido** referencia um produto no catálogo (via `produtoId`).
- **ConfiguracaoEstabelecimento** é um singleton (apenas um registro).
