import { MapPin } from 'lucide-react'
import { CONFIG } from '../constants/config'
import { aplicarMascaraTelefone, extrairDigitosTelefone } from '../utils/formatters'
import { FormValidation } from './FormValidation'

interface PickupFormProps {
  contato: string
  errorContato?: string
  onChangeContato: (value: string) => void
  onBlurContato: () => void
}

export function PickupForm({
  contato,
  errorContato,
  onChangeContato,
  onBlurContato,
}: PickupFormProps) {
  const handleContatoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitos = extrairDigitosTelefone(e.target.value)
    const mascarado = aplicarMascaraTelefone(digitos)
    onChangeContato(mascarado)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 p-3 bg-[var(--color-surface)] rounded-lg">
        <MapPin className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium text-[var(--color-text-primary)]">Endereço de Retirada</p>
          <p className="text-sm text-[var(--color-text-secondary)]">{CONFIG.pickupAddress}</p>
        </div>
      </div>

      <div>
        <label htmlFor="pickup-contato" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Contato <span className="text-red-500">*</span>
        </label>
        <input
          id="pickup-contato"
          type="tel"
          value={contato}
          onChange={handleContatoChange}
          onBlur={onBlurContato}
          placeholder="68 99999-9999"
          maxLength={13}
          aria-required="true"
          aria-describedby={errorContato ? 'pickup-contato-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        <FormValidation id="pickup-contato-error" error={errorContato} />
      </div>
    </div>
  )
}
