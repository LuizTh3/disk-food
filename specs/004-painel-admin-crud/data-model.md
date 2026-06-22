# Modelo de Dados: Painel Administrativo (CRUD)

## Coleções Firestore

### 1. `estabelecimento` (singleton)

Documento único com ID fixo: `config`

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `nome` | string | Sim | Mínimo 1 caractere |
| `subcategorias` | array<string> | Não | — |
| `horarioFuncionamento` | string | Não | — |
| `enderecoRetirada` | string | Não | — |
| `whatsapp` | string | Sim | Formato `55689XXXXXXXX` |
| `imagemUrl` | string | Não | URL válida de imagem |

**Exemplo de documento**:
```json
{
  "nome": "DiskFood",
  "subcategorias": ["Pizzaria", "Sorvetes", "Bebidas"],
  "horarioFuncionamento": "Seg–Sex 18h–23h / Sáb–Dom 12h–00h",
  "enderecoRetirada": "Rua das Delícias, 123 - Centro, Rio Branco - AC",
  "whatsapp": "5568999739841",
  "imagemUrl": "https://res.cloudinary.com/.../perfil/logo.jpg"
}
```

---

### 2. `categorias`

Coleção de documentos com IDs auto-gerados pelo Firestore.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `nome` | string | Sim | Mínimo 2 caracteres |
| `ordem` | number | Sim | Inteiro positivo, único |

**Exemplo de documento**:
```json
{
  "nome": "Pizzas",
  "ordem": 1
}
```

**Regras de negócio**:
- `ordem` deve ser única em toda a coleção (validação em aplicação)
- Ao excluir uma categoria, produtos com `categoriaId` correspondente ficam órfãos (sem categoria)
- Ordenação padrão: `ordem` ascendente

---

### 3. `produtos`

Coleção de documentos com IDs auto-gerados pelo Firestore.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `nome` | string | Sim | Mínimo 2 caracteres |
| `descricao` | string | Não | — |
| `categoriaId` | string | Sim | Referência a documento em `categorias` |
| `temVariacoes` | boolean | Sim | — |
| `precoUnico` | number | Condicional | > 0 (obrigatório se `temVariacoes === false`) |
| `variacoes` | array | Condicional | Mínimo 2 objetos (obrigatório se `temVariacoes === true`) |
| `imagemUrl` | string | Não | URL válida de imagem |
| `ativo` | boolean | Sim | — |
| `createdAt` | timestamp | Sim | Auto-preenchido |
| `updatedAt` | timestamp | Sim | Auto-preenchido |

**Estrutura de uma variação**:

```json
{
  "quantidade": 500,
  "unidade": "ml",
  "preco": 25.90
}
```

**Unidades permitidas**: `ml`, `g`, `mg`, `L`, `unidade`, `bolas`

**Exemplo de produto com preço único**:
```json
{
  "nome": "Coca-Cola 2L",
  "descricao": "Refrigerante gelado",
  "categoriaId": "abc123",
  "temVariacoes": false,
  "precoUnico": 12.00,
  "variacoes": [],
  "imagemUrl": "https://res.cloudinary.com/.../produtos/coca.jpg",
  "ativo": true,
  "createdAt": "2026-06-09T10:00:00Z",
  "updatedAt": "2026-06-09T10:00:00Z"
}
```

**Exemplo de produto com variações**:
```json
{
  "nome": "Sorvete Artesanal",
  "descricao": "Sorvete cremoso de diversos sabores",
  "categoriaId": "def456",
  "temVariacoes": true,
  "precoUnico": null,
  "variacoes": [
    { "quantidade": 1, "unidade": "bola", "preco": 8.00 },
    { "quantidade": 2, "unidade": "bolas", "preco": 14.00 },
    { "quantidade": 3, "unidade": "bolas", "preco": 19.00 }
  ],
  "imagemUrl": "https://res.cloudinary.com/.../produtos/sorvete.jpg",
  "ativo": true,
  "createdAt": "2026-06-09T10:00:00Z",
  "updatedAt": "2026-06-09T10:00:00Z"
}
```

**Regras de negócio**:
- Se `temVariacoes === false`, `precoUnico` é obrigatório e `variacoes` deve ser vazio ou omitido
- Se `temVariacoes === true`, `variacoes` deve conter no mínimo 2 objetos e `precoUnico` deve ser `null` ou omitido
- `categoriaId` pode referenciar uma categoria inexistente (órfãos) — exibir em seção "Sem categoria" no admin
- Produtos com `ativo === false` não aparecem no cardápio público
- Exclusão de produto remove o documento do Firestore, mas **não** remove a imagem do Cloudinary

---

## Relacionamentos

```
estabelecimento (config)
  └── singleton (não relaciona com outras coleções)

categorias
  └── 1:N → produtos (via categoriaId)

produtos
  └── N:1 → categorias (via categoriaId)
```

## Índices Recomendados

Firestore requer índices compostos para queries com `orderBy` + `where`:

1. `produtos` → `categoriaId` (asc) + `ordem` (asc): Para listar produtos agrupados por categoria
2. `categorias` → `ordem` (asc): Para listar categorias ordenadas (já indexado por padrão para ordenação simples)

## Notas de Migração

- Os dados existentes (mockados em `src/hooks/useStoreData.ts`) devem ser manualmente migrados para Firestore uma vez, ou recriados via painel admin
- O cardápio público (`HomePage`) deve ser atualizado para consumir dados do Firestore em vez de mocks
- O documento `estabelecimento/config` deve ser criado manualmente se não existir na primeira execução
