# Contrato: Itens do Carrinho (Estrutura Pai-Filho)

## Tipo: Data Contract

### Propósito

Define como itens de produto dinâmico são armazenados e organizados no carrinho (Zustand store).

### Estrutura

```typescript
// Extensão de ItemCarrinho para suporte a grupos dinâmicos
interface ItemCarrinho {
  itemId: string
  quantidade: number
  nomeVariacao?: string
  precoUnitario?: number

  // Novos campos (opcionais — apenas para produtos dinâmicos)
  grupoId?: string                    // Identificador do grupo
  ehPaiDinamico?: boolean            // true se é o item pai
  itensFilhos?: ItemCarrinho[]       // Lista de referências dos filhos (apenas no pai)
}
```

### Regras

1. **Identificador do item pai**: `dinamico_<produtoId>_<grupoId>`
2. **Identificador do item filho**: `dinamico_<produtoId>_<subcategoriaId>_<itemId>_<grupoId>`
3. **Agrupamento**: Todos os itens com o mesmo `grupoId` formam um grupo
4. **Cálculo do total do grupo**: `totalGrupo = precoUnitario(pai) + Σ(precoUnitario(filho) × quantidade(filho))`
5. **Remoção**: Remover o pai remove todos os filhos do mesmo `grupoId`
6. **Quantidade do pai**: Sempre 1 (representa a instância do produto dinâmico)

### Exemplo no carrinho (visual)

```
[Pai] 2 Bolas (R$ 5,00)
  ├── Maracujá x1
  ├── Morango x1
  └── Calda de Chocolate x1 (R$ 2,00)
     Total: R$ 7,00
```
