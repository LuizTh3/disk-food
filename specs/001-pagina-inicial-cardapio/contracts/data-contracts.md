# Data Contracts: Página Inicial do Cardápio

**Feature**: 001-pagina-inicial-cardapio
**Date**: 2026-06-08

## Mock Data Files

### `/src/data/store.json`

```typescript
interface Estabelecimento {
  id: string;
  nome: string;
  subtitulo: string;
  imagemPerfil: string;
  horarioFuncionamento: string;
  informacoes?: string;
}
```

### `/src/data/menu.json`

```typescript
interface Categoria {
  id: string;
  nome: string;
  ordem: number;
}

interface ItemCardapio {
  id: string;
  categoriaId: string;
  nome: string;
  descricao?: string;
  preco: number;
  imagem?: string;
  disponivel: boolean;
}

interface MenuData {
  categorias: Categoria[];
  itens: ItemCardapio[];
}
```

## State Contracts

### Cart Store (Zustand)

```typescript
interface ItemCarrinho {
  itemId: string;
  quantidade: number;
}

interface CartState {
  itens: ItemCarrinho[];
  quantidadeTotal: number;
  adicionar: (itemId: string) => void;
  remover: (itemId: string) => void;
  limpar: () => void;
}
```

### Persistência

- Chave no `localStorage`: `diskfood-cart`
- Formato: `ItemCarrinho[]`
- Hidratação: ao inicializar o store, ler `localStorage` e popular estado
- Sincronização: a cada mutação, serializar e salvar no `localStorage`

## API Boundaries (Future)

### Firestore Collections (v2)

- `stores/{storeId}` → Estabelecimento
- `stores/{storeId}/categories/{categoryId}` → Categoria
- `stores/{storeId}/items/{itemId}` → ItemCardapio

### Cloudinary Images (v2)

- `imagemPerfil`: `https://res.cloudinary.com/{cloud}/image/upload/{storeId}/profile`
- `imagem`: `https://res.cloudinary.com/{cloud}/image/upload/{storeId}/items/{itemId}`

## Validation Rules

- `preco > 0`
- `quantidade >= 1` em ItemCarrinho
- `categoriaId` deve existir em `categorias`
- `disponivel === true` para exibição
- Categorias sem itens disponíveis: filtradas na UI

## Data Flow

1. App carrega → `store.json` e `menu.json` importados
2. Componentes recebem dados via props
3. Interações de carrinho → `CartStore` (Zustand)
4. Zustand persiste em `localStorage` via middleware
5. Re-renderização seletiva dos componentes dependentes
