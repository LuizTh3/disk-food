import { Minus, Plus, ChevronRight } from 'lucide-react'
import { ItemPedido } from '../types'
import { formatarPreco } from '../utils/formatters'

interface OrderItemsProps {
  items: ItemPedido[]
  onUpdateQuantity: (itemId: string, delta: number) => void
  subtotal: number
}

export function OrderItems({ items, onUpdateQuantity, subtotal }: OrderItemsProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-[var(--color-text-secondary)]">
        <p>Seu carrinho está vazio.</p>
        <p className="text-sm mt-1">Adicione itens ao cardápio para começar.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
        Itens do Pedido
      </h3>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.itemId}
            className="flex items-center justify-between bg-[var(--color-surface)] rounded-lg p-3"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[var(--color-text-primary)] truncate">
                {item.nome}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {formatarPreco(item.precoUnitario)} × {item.quantidade}
              </p>
              {item.itensFilhos && item.itensFilhos.length > 0 && (
                <div className="pl-3 mt-1.5 space-y-0.5 border-l-2 border-[var(--color-border)]">
                  {item.itensFilhos.map((filho, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                      <ChevronRight className="w-3 h-3 shrink-0" />
                      <span className="truncate">{filho.subcategoriaTitulo}: {filho.itemNome}</span>
                      {filho.precoCobrado > 0 && (
                        <span className="shrink-0">{formatarPreco(filho.precoCobrado)}</span>
                      )}
                      <span className="shrink-0">x{filho.quantidade}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 ml-3">
              <button
                onClick={() => onUpdateQuantity(item.itemId, -1)}
                className="p-1.5 rounded-md bg-[var(--color-background)] hover:bg-[var(--color-border)] transition-colors"
                aria-label={`Remover ${item.nome}`}
              >
                <Minus className="w-4 h-4 text-[var(--color-text-primary)]" />
              </button>

              <span
                className="w-6 text-center font-semibold text-[var(--color-text-primary)]"
                aria-label={`Quantidade de ${item.nome}: ${item.quantidade}`}
              >
                {item.quantidade}
              </span>

              <button
                onClick={() => onUpdateQuantity(item.itemId, 1)}
                className="p-1.5 rounded-md bg-[var(--color-background)] hover:bg-[var(--color-border)] transition-colors"
                aria-label={`Adicionar ${item.nome}`}
              >
                <Plus className="w-4 h-4 text-[var(--color-text-primary)]" />
              </button>
            </div>

            <div className="ml-3 text-right min-w-[80px]">
              <p className="font-semibold text-[var(--color-text-primary)]">
                {formatarPreco(item.precoTotal)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Subtotal */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
        <span className="text-[var(--color-text-secondary)]">Subtotal</span>
        <span className="text-lg font-bold text-[var(--color-text-primary)]">
          {formatarPreco(subtotal)}
        </span>
      </div>
    </div>
  )
}
