# Modelo de Dados: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

## Coleções Firestore

### 1. `usuarios` (existente, sem alterações)

Documentos com ID = hash SHA-256 do telefone E.164.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `uid` | string | Sim | Hash SHA-256 do telefone |
| `nome` | string | Sim | Mínimo 2 caracteres |
| `telefone` | string | Sim | Formato E.164: `+55689XXXXXXXX` |
| `endereco` | map | Não | Estrutura Endereco |
| `createdAt` | timestamp | Sim | Auto-preenchido |
| `updatedAt` | timestamp | Sim | Auto-preenchido |

### 2. `pedidos` (atualizada)

Coleção de documentos com IDs auto-gerados pelo Firestore.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `usuarioId` | string | Sim | Referência ao documento em `usuarios` |
| `numeroPedido` | number | Sim | Sequencial da semana atual (1, 2, 3...) |
| `itens` | array | Sim | Mínimo 1 objeto |
| `subtotal` | number | Sim | > 0 |
| `taxaEntrega` | number | Sim | >= 0 (definido pelo admin no aceite) |
| `total` | number | Sim | > 0 (recalculado após aceite: subtotal + taxaEntrega) |
| `formaPagamento` | string | Sim | `pix`, `dinheiro`, `credito`, `debito` |
| `modalidade` | string | Sim | `delivery` ou `retirada` |
| `enderecoEntrega` | map | Condicional | Obrigatório se `modalidade === 'delivery'` |
| `status` | string | Sim | Ver enum abaixo |
| `motivoCancelamento` | string | Não | Preenchido quando status = `cancelado` |
| `observacoes` | string | Não | — |
| `troco` | string | Não | — |
| `createdAt` | timestamp | Sim | Auto-preenchido |
| `updatedAt` | timestamp | Sim | Auto-preenchido |

**Enum `StatusPedido` (atualizado)**:

| Valor | Descrição | Quem altera |
|---|---|---|
| `aguardando` | Pedido enviado pelo cliente, aguardando aceite do admin | Sistema (ao criar) |
| `em_preparo` | Admin aceitou o pedido e iniciou preparo | Admin |
| `saiu_para_entrega` | Pedido saiu para entrega (apenas delivery) | Admin |
| `pronto_para_retirada` | Pedido pronto para retirada (apenas retirada) | Admin |
| `entregue` | Pedido entregue ao cliente (apenas delivery) | Admin |
| `retirado` | Cliente retirou o pedido | Admin |
| `cancelado` | Pedido cancelado pelo admin | Admin |

**Regras de negócio**:
- `numeroPedido` é gerado por sequencial semanal via Firestore transaction
- `taxaEntrega` é 0 por padrão ao criar; definida pelo admin ao aceitar
- `total` é recalculado como `subtotal + taxaEntrega` ao aceitar o pedido
- `motivoCancelamento` só existe quando `status === 'cancelado'`
- Pedidos retirada não passam pelo estado de definição de frete

### 3. `config` (nova coleção)

Documentos de configuração global do sistema.

#### Documento: `config/sequencialPedidos`

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `ultimoNumero` | number | Sim | Último número de pedido usado na semana atual |
| `semanaAtual` | string | Sim | Ano-semana no formato `YYYY-WNN` (ex: `2026-W26`) |
| `updatedAt` | timestamp | Sim | Última atualização |

**Regras de negócio**:
- Toda segunda-feira, ao gerar o primeiro pedido da semana, o sistema detecta mudança de `semanaAtual` e reseta `ultimoNumero` para 0
- A geração do número usa Firestore transaction para garantir atomicidade
- Formato da semana: ISO week date (`YYYY-WNN`)

## Relacionamentos

```
usuarios (uid = hash do telefone)
  └── 1:N → pedidos (via usuarioId)

pedidos
  └── N:1 → usuarios (via usuarioId)
  └── itens contêm snapshot denormalizado de produtos

config/sequencialPedidos
  └── Contador global para geração de numeroPedido
```

## Índices Recomendados

Firestore requer índices compostos para queries com `orderBy` + `where`:

1. `pedidos` → sem índice adicional necessário para listagem admin (apenas `orderBy('createdAt', 'desc')`)
2. `pedidos` → `usuarioId` (asc) + `createdAt` (desc): Para histórico do cliente (já existente)

## Notas de Migração

- Os pedidos existentes não possuem `numeroPedido` nem `motivoCancelamento`; esses campos serão `undefined` em documentos antigos
- O status `recebido` (valor antigo) será substituído por `aguardando` nos novos pedidos
- A tela de admin de pedidos mostrará apenas pedidos criados após esta feature; pedidos antigos permanecem com status `recebido` e sem `numeroPedido`
- O documento `config/sequencialPedidos` deve ser criado manualmente no Firestore na primeira implantação com valor inicial: `{ ultimoNumero: 0, semanaAtual: "2026-W26" }`
