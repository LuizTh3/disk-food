# Contratos: Componentes do Painel Admin

## AdminPedidoCard

**Arquivo**: `src/components/admin/AdminPedidoCard.tsx`

**Props**:
```typescript
interface AdminPedidoCardProps {
  pedido: Pedido
  onExpandir: (pedido: Pedido) => void
}
```

**Exibe** (antes da expansão):
- `Pedido #N`
- Data e horário (formato `pt-BR`)
- `Cliente: [nome]` (resolvido de `usuarioId`)
- Resumo de itens: `Nx [nome], ...`
- `Total: R$ X.XX`
- Badge de status com cor
- Botão `Expandir`

**Estados**: Normal, sem dados do cliente (exibe `---` temporariamente).

---

## AdminPedidoModal

**Arquivo**: `src/components/admin/AdminPedidoModal.tsx`

**Props**:
```typescript
interface AdminPedidoModalProps {
  pedido: Pedido | null
  onFechar: () => void
  onStatusChange: (pedidoId: string, novoStatus: StatusPedido, dados?: Partial<Pedido>) => void
}
```

**Seções**:
- Cabeçalho: `Pedido #N` + timestamp + status badge
- Itens: nome, variação, quantidade, preço unitário, subtotal
- Itens filhos (se `itensFilhos`): subcategoria, nome, valor individual
- Financeiro: subtotal + frete + total
- Endereço (se delivery): logradouro, numero, bairro, **referencia**
- Pagamento, observações, troco
- Motivo de cancelamento (se cancelado)

**Botões contextuais** (dependem do status):

| Status | Botão 1 | Botão 2 | Botão 3 |
|--------|---------|---------|---------|
| `aguardando` | Receber pedido | **Cancelar** | Cliente |
| `em_preparo` (delivery) | Editar frete | Saiu para entrega | **Cancelar** |
| `em_preparo` (retirada) | — | Pronto para retirada | **Cancelar** |
| `saiu_para_entrega` | Confirmar entrega | **Cancelar** | Cliente |
| `pronto_para_retirada` | Confirmar retirada | **Cancelar** | Cliente |
| `entregue` | — | — | Entrar em contato |
| `retirado` | — | — | Entrar em contato |
| `cancelado` | — | — | **Entrar em contato** |

**Observações**:
- "Cancelar" aparece em todos os status exceto `entregue` e `retirado`
- "Entrar em contato" aparece apenas em `entregue`, `retirado` e `cancelado`
- "Cliente" aparece em todos os status (abre wa.me com template de preparo/recebimento)
- Após cancelamento: "Entrar em contato" substitui "Cancelar"

---

## CancelOrderModal

**Arquivo**: `src/components/admin/CancelOrderModal.tsx`

**Props**:
```typescript
interface CancelOrderModalProps {
  aberto: boolean
  onFechar: () => void
  onConfirmar: (motivo: string) => void
}
```

**Requisitos de acessibilidade** (Constitution III):
- `role="alertdialog"`
- Campo motivo: `aria-required="true"`, `aria-describedby` para mensagem de erro
- Erro de campo vazio: `role="alert"`
- Foco gerenciado ao abrir/fechar

---

## FreightEditor

**Arquivo**: `src/components/admin/FreightEditor.tsx`

**Props**:
```typescript
interface FreightEditorProps {
  valorAtual: number
  onSalvar: (novoValor: number) => void
  onCancelar: () => void
}
```

**Comportamento**:
- Input numérico com valor mínimo R$ 0,00
- Exibe "Frete: Grátis" quando valor = 0
- Rejeita valores negativos
- Ao salvar: `total = subtotal + novoValor`
