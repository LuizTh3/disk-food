import { ItemPedidoFirestore } from '../types'
import { formatarPreco } from '../utils/formatters'

interface OrderDetailItemProps {
  item: ItemPedidoFirestore
}

export function OrderDetailItem({ item }: OrderDetailItemProps) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-[var(--color-border)] last:border-0">
      <div className="w-12 h-12 rounded-lg overflow-hidden bg-[var(--color-placeholder-bg)] flex-shrink-0">
        {item.imagemUrl ? (
          <img
            src={item.imagemUrl}
            alt={item.nome}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-text-secondary)] text-xs">
            IMG
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
          {item.nome}{item.nomeVariacao ? ` - ${item.nomeVariacao}` : ''}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">
          {item.quantidade}x {formatarPreco(item.precoUnitario)}
        </p>
      </div>
      <div className="text-sm font-semibold text-[var(--color-text-primary)]">
        {formatarPreco(item.precoTotal)}
      </div>
    </div>
  )
}
