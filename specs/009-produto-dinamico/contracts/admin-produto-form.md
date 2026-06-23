# Contrato: Formulário Admin de Produto

## Tipo: UI Contract

### Propósito

Define a interface entre o seletor de tipo de produto e os campos condicionais no formulário admin.

### Comportamento

```
Estado: tipo ∈ {'simples', 'variacoes', 'dinamico'}
         ↑ Substitui o booleano `temVariacoes`
```

| tipo | Campos exibidos | Campos ocultos |
|------|----------------|----------------|
| `'simples'` | precoUnico | variacoes, subcategorias |
| `'variacoes'` | variacoes[] | precoUnico, subcategorias |
| `'dinamico'` | subcategorias[] | precoUnico, variacoes |

### Eventos

- `onTipoChange(tipo)`: quando o usuário seleciona um tipo no seletor
- `onSubcategoriaAdd(subcategoria)`: quando uma subcategoria é adicionada
- `onSubcategoriaRemove(id)`: quando uma subcategoria é removida
- `onSubcategoriaReorder(subcategorias)`: quando a ordem é alterada
- `onItemAdd(subcategoriaId, item)`: quando um item é adicionado a uma subcategoria
- `onItemRemove(subcategoriaId, itemId)`: quando um item é removido
- `onItemReorder(subcategoriaId, itens)`: quando a ordem dos itens é alterada

### Validação (lado do formulário)

- `tipo` deve ser um dos três valores válidos
- Subcategoria: `titulo` obrigatório, `limite` >= 0
- Item: `nome` obrigatório, `valor` >= 0
- Produto dinâmico deve ter ao menos uma subcategoria com ao menos um item
