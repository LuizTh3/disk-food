# Data Model: Admin Toggle Recursos

> Modificações nos tipos existentes para suportar os 3 toggles. Apenas campos novos ou alterados são listados — os demais campos permanecem como estão.

---

## 1. Estabelecimento (`estabelecimento/config` — Firestore)

**Documento**: `estabelecimento/config` (singleton)
**Serviço**: `estabelecimentoService.ts`

| Campo | Tipo | Default | Descrição |
|-------|------|---------|-----------|
| `aberto` | `boolean` | `true` | Status do estabelecimento. Admin alterna em admin/configuracoes. |
| `somAtivo` | `boolean` | `false` | Preferência de notificação sonora. Admin alterna em admin/configuracoes. |

**Interface TypeScript** (`types/index.ts`):

```typescript
// NOVOS campos em EstabelecimentoAdmin
interface EstabelecimentoAdmin {
  // ...campos existentes...
  aberto: boolean
  somAtivo: boolean
}
```

---

## 2. Subcategoria (inline em `Produto` — Firestore)

**Documento**: `produtos/{produtoId}` (campo `subcategorias[]`)
**Serviço**: `dynamicProductService.ts`

| Campo | Tipo | Default | Descrição |
|-------|------|---------|-----------|
| `ativo` | `boolean` | `true` | Se a subcategoria está visível. Quando `false`, todos os itens filhos são considerados inativos. |

**Interface TypeScript** (`types/index.ts`):

```typescript
// MODIFICADO — novo campo opcional
interface Subcategoria {
  id: string
  titulo: string
  modo: 'gratuito' | 'pago'
  limite: number
  itens: SubcategoriaItem[]
  ordem: number
  ativo?: boolean      // NOVO — default true
}
```

---

## 3. SubcategoriaItem (inline em `Subcategoria`)

**Documento**: `produtos/{produtoId}` → `subcategorias[].itens[]`
**Serviço**: `dynamicProductService.ts`

| Campo | Tipo | Default | Descrição |
|-------|------|---------|-----------|
| `ativo` | `boolean` | `true` | Se o item individual está visível. Independente do status da subcategoria pai. |

**Interface TypeScript** (`types/index.ts`):

```typescript
// MODIFICADO — novo campo opcional
interface SubcategoriaItem {
  id: string
  nome: string
  valor: number
  ordem: number
  ativo?: boolean      // NOVO — default true
}
```

---

## 4. Comportamento de herança de estado

O estado de visibilidade de um item é determinado por:

```
visivel = subcategoria.ativo !== false && item.ativo !== false
```

Ou seja:
- Subcategoria `ativo: false` → todos os itens ficam invisíveis, independente do `ativo` individual.
- Subcategoria `ativo: true` (ou undefined) → cada item respeita seu próprio `ativo`.

**No mock**: Adicionar `ativo: true` aos objetos mockados em `src/data/mock.ts`.

---

## 5. Dados mockados

Em `src/data/mock.ts`, adicionar os campos com fallback:

```typescript
// Mock de Subcategoria
{
  id: 'sub-1',
  titulo: 'Adicionais',
  modo: 'pago',
  limite: 3,
  itens: [
    { id: 'item-1', nome: 'Bacon', valor: 3, ordem: 0, ativo: true },
    { id: 'item-2', nome: 'Cheddar', valor: 2.5, ordem: 1, ativo: true },
  ],
  ordem: 0,
  ativo: true,
}
```
