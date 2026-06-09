import { Store, Truck } from 'lucide-react'
import { TipoPedido } from '../types'

interface OrderTypeSelectorProps {
  value: TipoPedido | null
  onChange: (tipo: TipoPedido) => void
}

export function OrderTypeSelector({ value, onChange }: OrderTypeSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
        Tipo de Pedido
      </h3>

      <div
        className="grid grid-cols-2 gap-3"
        role="radiogroup"
        aria-label="Selecione o tipo de pedido"
      >
        <button
          type="button"
          role="radio"
          aria-checked={value === 'retirada'}
          onClick={() => onChange('retirada')}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
            value === 'retirada'
              ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
              : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'
          }`}
        >
          <Store className={`w-6 h-6 ${value === 'retirada' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`} />
          <span className={`font-medium ${value === 'retirada' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)]'}`}>
            Retirada
          </span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={value === 'delivery'}
          onClick={() => onChange('delivery')}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
            value === 'delivery'
              ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
              : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'
          }`}
        >
          <Truck className={`w-6 h-6 ${value === 'delivery' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`} />
          <span className={`font-medium ${value === 'delivery' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)]'}`}>
            Delivery
          </span>
        </button>
      </div>
    </div>
  )
}
