import { ItemPedidoFirestore } from '../types'
import { formatarPreco } from '../utils/formatters'

interface OrderDetailItemProps {
  item: ItemPedidoFirestore
  imagemUrl?: string | null
}

export function OrderDetailItem({ item, imagemUrl }: OrderDetailItemProps) {
  return (
    <div className="py-3 border-b border-[var(--color-border)] last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[var(--color-placeholder-bg)] flex-shrink-0">
          {imagemUrl || item.imagemUrl ? (
            <img
              src={imagemUrl || item.imagemUrl}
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
      {item.itensFilhos && item.itensFilhos.length > 0 && (
        <div className="ml-14 mt-2 space-y-1">
          {item.itensFilhos.map((filho, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
              <span className="w-1 h-1 rounded-full bg-[var(--color-text-secondary)] shrink-0" />
              <span className="truncate">{filho.itemNome}</span>
              {filho.precoCobrado > 0 && (
                <span className="shrink-0">{formatarPreco(filho.precoCobrado)}</span>
              )}
              <span className="shrink-0">x{filho.quantidade}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
