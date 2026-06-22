# Contrato de Interface: Modal de Detalhes do Produto (ProductDetailModal)

**Feature**: `007-produto-variacoes-admin-tipo`

## Props

```typescript
interface ProductDetailModalProps {
  item: ItemCardapio
  isOpen: boolean
  onClose: () => void
  onAdicionar: (payload: AdicionarPayload) => void
}

interface AdicionarPayload {
  itemId: string          // produtoId ou produtoId__var_{index}
  quantidade: number
  nomeVariacao?: string   // ex: "500ml", undefined para preco base
  precoUnitario: number   // preco da variacao ou preco base
}
```

## Comportamento

### Abertura

- Disparada por: clique na foto, nome ou descrição do `ItemCard` (todos os produtos).
- Disparada por: clique no botão "+" do `ItemCard` (apenas produtos com `temVariacoes === true`).
- O modal deve animar entrada (fade-in + scale) em no máximo 200ms.

### Layout Mobile-First

```
┌─────────────────────────────┐
│  [X]                        │  ← botao fechar (aria-label="Fechar modal")
│  ┌───────────────────────┐  │
│  │      FOTO (h-48)      │  │  ← object-cover, w-full
│  └───────────────────────┘  │
│  NOME DO PRODUTO            │  ← font-semibold, text-lg
│  Descricao completa...      │  ← text-sm, text-secondary
│                              │
│  Variações:                 │  ← apenas se temVariacoes
│  ○ Preço base    R$ 10,00   │  ← selecionado por padrao (radio)
│  ○ 500ml         R$ 12,00   │
│  ○ 1L            R$ 15,00   │
│                              │
│  Quantidade:                │
│  [-]  3  [+]                │  ← minimo 1, controles +/-
│                              │
│  ┌───────────────────────┐  │
│  │  Adicionar R$ 45,00   │  │  ← botao fixo na parte inferior
│  └───────────────────────┘  │
└─────────────────────────────┘
```

- Em desktop: modal centralizado com `max-w-lg`.
- Em mobile: modal ocupa a tela inteira ou quase inteira (`max-h-[90vh]` com scroll interno).

### Seleção de Variação

- Tipo: radio group (`role="radiogroup"`, `aria-label="Variações do produto"`).
- Opções: preço base (sempre presente se `temVariacoes`) + cada item de `variacoes`.
- Representação de cada opção: `{quantidade}{unidade}` à esquerda, preço formatado à direita.
- Estado selecionado: `aria-checked="true"`, borda destacada com cor primária.
- Preço total dinâmico: `precoUnitario * quantidade`, atualizado ao trocar variação ou quantidade.

### Seletor de Quantidade

- Botão "-": decrementa em 1; desabilitado quando quantidade === 1.
- Botão "+": incrementa em 1.
- Valor exibido entre os botões.
- `aria-label` nos botões: "Diminuir quantidade", "Aumentar quantidade".

### Ação "Adicionar"

- Texto do botão: "Adicionar ao carrinho — {precoTotal}".
- Ao clicar: chama `onAdicionar` com o payload e fecha o modal (`onClose`).
- O botão nunca fica desabilitado (preço base sempre selecionado por padrão).

### Fechamento

- Botão X no canto superior direito.
- Clique no overlay escuro (`bg-black/50`).
- Tecla `Escape`.
- Ao fechar sem adicionar: nenhum item é adicionado ao carrinho.

## Estados

| Estado | Descrição |
|--------|-----------|
| `isOpen = false` | Modal não renderizado (ou renderizado com `display: none`) |
| `isOpen = true, temVariacoes = false` | Exibe apenas descrição, preço, seletor de quantidade e botão adicionar |
| `isOpen = true, temVariacoes = true` | Exibe descrição, radio group de variações (preço base selecionado), seletor de quantidade e botão adicionar |
