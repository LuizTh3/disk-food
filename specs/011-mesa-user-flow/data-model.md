# Data Model: Perfil do Usuário, Mesas e Fluxo de Pedidos

## Entidades

### Usuario

Entidade que representa o cliente do estabelecimento. Já existente em `src/types/index.ts:178`.

**Fields**:

| Campo | Tipo | Descrição | Mudanças |
|-------|------|-----------|----------|
| `uid` | `string` | ID único do usuário | — |
| `nome` | `string` | Nome do cliente | Agora editável via perfil (FR-001) |
| `telefone` | `string` | Número de contato | Agora editável via perfil (FR-001) |
| `endereco` | `Endereco?` | Endereço do cliente | Agora editável via perfil (FR-001) |
| `createdAt` | `Date?` | Data de criação | — |
| `updatedAt` | `Date?` | Data de última atualização | Atualizar ao editar perfil |

**Validações**:
- `nome`: obrigatório, não vazio
- `telefone`: formato `XX XXXXX-XXXX`, mínimo 10 dígitos
- `endereco.logradouro`: obrigatório se endereço preenchido

### Mesa

Nova entidade que representa uma mesa física do estabelecimento.

**Fields**:

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | `string` | ID único da mesa |
| `identificador` | `string` | Nome ou número visível da mesa (ex.: "05", "Mesa do Fundo") |
| `ordem` | `number` | Ordem de exibição no seletor |
| `createdAt` | `Date` | Data de cadastro |
| `updatedAt` | `Date` | Data da última atualização |

**Validações**:
- `identificador`: obrigatório, único (sem duplicatas), mínimo 1 caractere
- Não pode ser excluída se houver pedidos ativos (status ≠ `finalizado` ou `cancelado`)

### Pedido (alterações)

Entidade central que representa um pedido. Já existente em `src/types/index.ts:214`.

**Alterações**:

| Campo | Tipo | Descrição | Mudança |
|-------|------|-----------|---------|
| `modalidade` | `TipoPedido` | `'mesa'` \| `'delivery'` | Tipo `'retirada'` removido, adicionado `'mesa'` |
| `mesaId` | `string?` | ID da mesa selecionada (apenas para tipo Mesa) | **Novo** |
| `mesaIdentificador` | `string?` | Nome da mesa para referência textual | **Novo** |
| `nomeCliente` | `string?` | Nome do cliente (pedido Mesa) | **Novo** (capturado no formulário Mesa) |
| `contato` | `string?` | Contato do cliente (pedido Mesa) | **Novo** (capturado no formulário Mesa) |
| `observacoes` | `string?` | Observações do cliente | Já existe, agora também para Mesa |
| `enderecoEntrega` | `Endereco?` | Endereço para delivery | Apenas para tipo delivery |

**Campos não utilizados para Mesa**: `enderecoEntrega`, `taxaEntrega`, `troco`, `formaPagamento`, `pontoReferencia`

### StatusPedido

**Type**: `src/types/index.ts:187`

**Alterações**:
- Remover: `'pronto_para_retirada'`, `'retirado'`
- Adicionar: `'finalizado'`
- Manter: `'aguardando'`, `'em_preparo'`, `'saiu_para_entrega'`, `'entregue'`, `'cancelado'`

**Novos valores**:

| Status | Descrição | Cancelável |
|--------|-----------|------------|
| `aguardando` | Pedido recebido, aguardando aceite | ✅ |
| `em_preparo` | Sendo preparado (admin clicou "Receber") | ✅ |
| `saiu_para_entrega` | Saiu para entrega (apenas delivery) | ✅ |
| `finalizado` | Pedido completo (admin clicou "Finalizar") | ❌ |
| `entregue` | Entregue (apenas delivery) | ❌ |
| `cancelado` | Cancelado pelo admin | — |

### Mesa no Pedido (dados para WhatsApp)

Ao clicar em "Cliente" em um pedido Mesa, a mensagem WhatsApp contém:
```
*Pedido Recebido!* ✅

Olá [nomeCliente]!

Seu pedido na *Mesa [mesaIdentificador]* foi recebido com sucesso!

*Itens:*
- [N]x [item] - R$ [valor]
...

*Total: R$ [total]*

Em breve estaremos levando seu pedido! 🍽️
```

## Máquina de Estados

### Pedido Mesa

```
               ┌──────────────┐
               │  aguardando  │──→ cancelado
               └──────┬───────┘
                      │ Receber
                      ▼
               ┌──────────────┐
     ┌────────→│  em_preparo  │─────────┐
     │         └──────┬───────┘         │
     │                │ Finalizar       │
     │                ▼                 │
     │          ┌──────────────┐        │
     │          │  finalizado  │        │
     │          └──────────────┘        │
     │                                  │
     └────────── Cancelar ──────────────┘
                        │
                        ▼
                  ┌──────────┐
                  │ cancelado│
                  └──────────┘
```

**Transições**:
- `aguardando` → `em_preparo` (Receber) | `cancelado`
- `em_preparo` → `finalizado` (Finalizar) | `cancelado`
- `finalizado` → (terminal)
- `cancelado` → (terminal)

### Pedido Delivery

Mantém máquina de estados existente:

```
aguardando → em_preparo → saiu_para_entrega → entregue
                                       ↳ cancelado (qualquer estágio)
```

### Botões por Status (Mesa)

| Status | Botão 1 | Botão 2 | Botão 3 |
|--------|---------|---------|---------|
| `aguardando` | Receber | Cancelar | — |
| `em_preparo` | Finalizar | Cancelar | Cliente |
| `finalizado` | — | — | — |
| `cancelado` | — | — | — |

## Regras de Validação

### Perfil do Usuário (FR-001 a FR-003)
- `nome`: obrigatório, mínimo 2 caracteres
- `telefone`: obrigatório, formato `XX XXXXX-XXXX`, mínimo 10 dígitos
- `endereco.logradouro`: obrigatório se endereço for informado

### Cadastro de Mesa (FR-007, FR-008)
- `identificador`: obrigatório, único (case-insensitive), mínimo 1 caractere
- Exclusão bloqueada se mesa tiver pedidos com status ≠ `finalizado` e ≠ `cancelado`

### Pedido Mesa (FR-010 a FR-012)
- `mesaId`: obrigatório na finalização (selecão obrigatória)
- Campos: `nomeCliente`, `contato`, `observacoes` — `nome` obrigatório, `contato` obrigatório, `observacoes` opcional
- Sem mesa cadastrada: exibir "Nenhuma mesa disponível" e bloquear finalização

### Cancelamento (FR-015)
- Motivo obrigatório (mesmo comportamento do Delivery)
- Disponível apenas antes de `finalizado`

### WhatsApp Mesa (FR-018)
- Mensagem: confirmação de recebimento + itens + mesa + total
- Apenas para pedidos tipo Mesa (Delivery mantém comportamento atual)
