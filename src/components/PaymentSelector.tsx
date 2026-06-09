import { QrCode, Banknote, CreditCard, Landmark } from 'lucide-react'
import { MetodoPagamento } from '../types'
import { FormValidation } from './FormValidation'

interface PaymentSelectorProps {
  value: MetodoPagamento | null
  onChange: (metodo: MetodoPagamento) => void
  troco: string
  errorTroco?: string
  subtotal: number
  onChangeTroco: (value: string) => void
  onBlurTroco: () => void
}

const metodos = [
  { id: 'pix' as MetodoPagamento, label: 'Pix', icon: QrCode },
  { id: 'dinheiro' as MetodoPagamento, label: 'Dinheiro', icon: Banknote },
  { id: 'credito' as MetodoPagamento, label: 'Crédito', icon: CreditCard },
  { id: 'debito' as MetodoPagamento, label: 'Débito', icon: Landmark },
] as const

export function PaymentSelector({
  value,
  onChange,
  troco,
  errorTroco,
  subtotal,
  onChangeTroco,
  onBlurTroco,
}: PaymentSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
        Forma de Pagamento
      </h3>

      <div
        className="grid grid-cols-2 gap-2"
        role="radiogroup"
        aria-label="Selecione a forma de pagamento"
      >
        {metodos.map((metodo) => {
          const Icon = metodo.icon
          const isActive = value === metodo.id

          return (
            <button
              key={metodo.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange(metodo.id)}
              className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 ${
                isActive
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                  : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`} />
              <span className={`text-sm font-medium ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)]'}`}>
                {metodo.label}
              </span>
            </button>
          )
        })}
      </div>

      {value === 'dinheiro' && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-200">
          <label htmlFor="troco" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
            Troco para quanto?
          </label>
          <input
            id="troco"
            type="number"
            value={troco}
            onChange={(e) => onChangeTroco(e.target.value)}
            onBlur={onBlurTroco}
            placeholder={`Mínimo: ${subtotal.toFixed(2).replace('.', ',')}`}
            min={subtotal}
            step="0.01"
            className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
          />
          <FormValidation id="troco-error" error={errorTroco} />
        </div>
      )}
    </div>
  )
}
