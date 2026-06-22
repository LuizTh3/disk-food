# Modelo de Dados: Usuário, Histórico de Pedidos e Perfil de Produtos

## Coleções Firestore

### 1. `usuarios`

Documentos com ID igual ao hash SHA-256 do número de telefone no formato E.164. O mesmo telefone sempre gera o mesmo ID, permitindo recuperação cross-device sem autenticação tradicional.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `uid` | string | Sim | Hash SHA-256 do telefone E.164 |
| `nome` | string | Sim | Mínimo 2 caracteres |
| `telefone` | string | Sim | Formato E.164: `+55689XXXXXXXX` |
| `endereco` | map | Não | Estrutura abaixo |
| `createdAt` | timestamp | Sim | Auto-preenchido |
| `updatedAt` | timestamp | Sim | Auto-preenchido |

**Estrutura do `endereco`**:

```json
{
  "logradouro": "Rua das Flores",
  "numero": "123",
  "complemento": "Apto 45",
  "bairro": "Centro",
  "cidade": "Rio Branco",
  "referencia": "Próximo ao mercado"
}
```

**Exemplo de documento**:

```json
{
  "uid": "abc123def456",
  "nome": "Maria Silva",
  "telefone": "+5568999998888",
  "endereco": {
    "logradouro": "Rua das Flores",
    "numero": "123",
    "complemento": "Apto 45",
    "bairro": "Centro",
    "cidade": "Rio Branco",
    "referencia": "Próximo ao mercado"
  },
  "createdAt": "2026-06-18T10:00:00Z",
  "updatedAt": "2026-06-18T10:00:00Z"
}
```

**Regras de negócio**:
- Documento é criado na primeira vez que o usuário informa nome e telefone (modal ou carrinho)
- Se o usuário informar um telefone já cadastrado, o perfil existente é atualizado e carregado
- O `endereco` é atualizado sempre que o usuário finaliza um pedido com modalidade delivery
- O documento pode ser criado tanto pelo modal inicial quanto pelo formulário do carrinho
- Não há verificação OTP; a autenticidade é baseada apenas no conhecimento do número de telefone

---

### 2. `pedidos`

Coleção de documentos com IDs auto-gerados pelo Firestore.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `usuarioId` | string | Sim | Referência ao `uid` do documento em `usuarios` |
| `itens` | array | Sim | Mínimo 1 objeto |
| `subtotal` | number | Sim | > 0 |
| `taxaEntrega` | number | Sim | >= 0 |
| `total` | number | Sim | > 0 |
| `formaPagamento` | string | Sim | `pix`, `dinheiro`, `credito`, `debito` |
| `modalidade` | string | Sim | `delivery` ou `retirada` |
| `enderecoEntrega` | map | Condicional | Obrigatório se `modalidade === 'delivery'` |
| `status` | string | Sim | Ver enum abaixo |
| `observacoes` | string | Não | — |
| `troco` | string | Não | — |
| `createdAt` | timestamp | Sim | Auto-preenchido |
| `updatedAt` | timestamp | Sim | Auto-preenchido |

**Enum `StatusPedido`**:

| Valor | Descrição |
|---|---|
| `recebido` | Pedido enviado via WhatsApp, aguardando confirmação |
| `em_preparo` | Estabelecimento confirmou e iniciou preparo |
| `saiu_para_entrega` | Pedido saiu para entrega (apenas delivery) |
| `pronto_para_retirada` | Pedido pronto para retirada (apenas retirada) |
| `entregue` | Pedido entregue ao cliente (apenas delivery) |
| `retirado` | Cliente retirou o pedido (apenas retirada) |
| `cancelado` | Pedido cancelado |

**Estrutura de um item do pedido**:

```json
{
  "produtoId": "prod123",
  "nome": "Pizza Margherita",
  "imagemUrl": "https://res.cloudinary.com/.../produtos/pizza.jpg",
  "precoUnitario": 45.90,
  "quantidade": 2,
  "precoTotal": 91.80
}
```

**Exemplo de pedido delivery**:

```json
{
  "usuarioId": "abc123def456",
  "itens": [
    {
      "produtoId": "prod123",
      "nome": "Pizza Margherita",
      "imagemUrl": "https://res.cloudinary.com/.../produtos/pizza.jpg",
      "precoUnitario": 45.90,
      "quantidade": 2,
      "precoTotal": 91.80
    },
    {
      "produtoId": "prod456",
      "nome": "Refrigerante 2L",
      "imagemUrl": "https://res.cloudinary.com/.../produtos/refri.jpg",
      "precoUnitario": 12.00,
      "quantidade": 1,
      "precoTotal": 12.00
    }
  ],
  "subtotal": 103.80,
  "taxaEntrega": 5.00,
  "total": 108.80,
  "formaPagamento": "pix",
  "modalidade": "delivery",
  "enderecoEntrega": {
    "logradouro": "Rua das Flores",
    "numero": "123",
    "complemento": "Apto 45",
    "bairro": "Centro",
    "cidade": "Rio Branco",
    "referencia": "Próximo ao mercado"
  },
  "status": "recebido",
  "observacoes": "Sem cebola",
  "createdAt": "2026-06-18T20:00:00Z",
  "updatedAt": "2026-06-18T20:00:00Z"
}
```

**Exemplo de pedido retirada**:

```json
{
  "usuarioId": "abc123def456",
  "itens": [
    {
      "produtoId": "prod789",
      "nome": "Hambúrguer Artesanal",
      "imagemUrl": "https://res.cloudinary.com/.../produtos/burger.jpg",
      "precoUnitario": 28.00,
      "quantidade": 1,
      "precoTotal": 28.00
    }
  ],
  "subtotal": 28.00,
  "taxaEntrega": 0,
  "total": 28.00,
  "formaPagamento": "dinheiro",
  "modalidade": "retirada",
  "enderecoEntrega": null,
  "status": "em_preparo",
  "troco": "30.00",
  "createdAt": "2026-06-18T19:00:00Z",
  "updatedAt": "2026-06-18T19:00:00Z"
}
```

**Regras de negócio**:
- `enderecoEntrega` é obrigatório apenas quando `modalidade === 'delivery'`
- `taxaEntrega` deve ser 0 quando `modalidade === 'retirada'`
- O `status` é atualizado pelo administrador (manualmente ou via painel)
- Produtos removidos do cardápio após o pedido ainda mantêm seus dados denormalizados em `itens` (snapshot do momento do pedido)
- A listagem de histórico usa `usuarioId` + `createdAt` descendente

---

## Relacionamentos

```
usuarios (uid = Firebase Auth UID)
  └── 1:N → pedidos (via usuarioId)

pedidos
  └── N:1 → usuarios (via usuarioId)
  └── itens contêm snapshot denormalizado de produtos
```

## Índices Recomendados

Firestore requer índices compostos para queries com `orderBy` + `where`:

1. `pedidos` → `usuarioId` (asc) + `createdAt` (desc): Para listar histórico de pedidos de um usuário ordenado por data

## Notas de Migração

- Os pedidos existentes (enviados apenas via WhatsApp, sem persistência) não serão migrados; o histórico começa vazio para todos os usuários
- A coleção `usuarios` será populada conforme os usuários se cadastrarem
- O documento `usuarios/{uid}` é criado automaticamente no primeiro acesso, sem necessidade de confirmação
