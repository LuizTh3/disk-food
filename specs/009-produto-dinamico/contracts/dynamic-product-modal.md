# Contrato: Modal de Seleção do Produto Dinâmico (Cliente)

## Tipo: UI Contract

### Propósito

Define a interface do modal que o cliente visualiza ao clicar em um produto dinâmico no cardápio.

### Entrada

```typescript
interface DynamicProductModalProps {
  produto: Produto              // Produto com tipo='dinamico'
  isOpen: boolean
  onClose: () => void
  onConfirm: (selecoes: SelecaoDinamicaConfirmada[]) => void
  // selecoes já processadas (precoCobrado calculado, avisos resolvidos)
}

interface SelecaoDinamicaConfirmada {
  subcategoriaId: string
  subcategoriaTitulo: string
  itemId: string
  itemNome: string
  quantidade: number
  precoCobrado: number   // 0 = gratuito
  modo: 'gratuito' | 'pago' | 'dinamico'
}
```

### Comportamento por Modo

| Modo | Exibe preço | Comportamento ao atingir limite |
|------|-------------|--------------------------------|
| gratuito | Não | Desabilita incremento |
| pago | Sim | Desabilita incremento |
| dinâmico | Sim | Exibe aviso "Você será cobrado por este item. Deseja continuar?" antes de permitir |

### Estados

- **Carregando**: Skeleton loader enquanto dados do produto são obtidos
- **Vazio**: Mensagem "Este produto não possui itens disponíveis" se `subcategorias` estiver vazia
- **Normal**: Subcategorias com itens e controles de quantidade
- **Bloqueado**: Subcategoria com limite 0 exibe itens mas controles desabilitados
- **Aviso**: Modal de confirmação para cobrança extra no modo dinâmico

### Saída

O modal retorna `onConfirm(selecoes)` com todas as seleções processadas. O chamador (cardápio) adiciona ao carrinho:
1. Um item pai (produto dinâmico com valor base)
2. N itens filho (cada seleção)
