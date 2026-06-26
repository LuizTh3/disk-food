import { aplicarMascaraTelefone, extrairDigitosTelefone } from '../utils/formatters'
import { FormValidation } from './FormValidation'

interface DeliveryFormProps {
  endereco: string
  pontoReferencia: string
  contato: string
  errorEndereco?: string
  errorContato?: string
  onChangeEndereco: (value: string) => void
  onChangePontoReferencia: (value: string) => void
  onChangeContato: (value: string) => void
  onBlurEndereco: () => void
  onBlurContato: () => void
}

export function DeliveryForm({
  endereco,
  pontoReferencia,
  contato,
  errorEndereco,
  errorContato,
  onChangeEndereco,
  onChangePontoReferencia,
  onChangeContato,
  onBlurEndereco,
  onBlurContato,
}: DeliveryFormProps) {
  const handleContatoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitos = extrairDigitosTelefone(e.target.value)
    const mascarado = aplicarMascaraTelefone(digitos)
    onChangeContato(mascarado)
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="delivery-endereco" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Endereço <span className="text-red-500">*</span>
        </label>
        <input
          id="delivery-endereco"
          type="text"
          value={endereco}
          onChange={(e) => onChangeEndereco(e.target.value)}
          onBlur={onBlurEndereco}
          placeholder="Rua, número, bairro, cidade"
          aria-required="true"
          aria-describedby={errorEndereco ? 'delivery-endereco-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        <FormValidation id="delivery-endereco-error" error={errorEndereco} />
      </div>

      <div>
        <label htmlFor="delivery-referencia" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Ponto de Referência
        </label>
        <input
          id="delivery-referencia"
          type="text"
          value={pontoReferencia}
          onChange={(e) => onChangePontoReferencia(e.target.value)}
          placeholder="Próximo a..."
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        <p className="text-red-400 mt-1 text-xs">
          Frete: Você receberá uma mensagem via WhatsApp com as informações do frete.
        </p>
      </div>

      <div>
        <label htmlFor="delivery-contato" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Contato <span className="text-red-500">*</span>
        </label>
        <input
          id="delivery-contato"
          type="tel"
          value={contato}
          onChange={handleContatoChange}
          onBlur={onBlurContato}
          placeholder="68 99999-9999"
          maxLength={13}
          aria-required="true"
          aria-describedby={errorContato ? 'delivery-contato-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        <FormValidation id="delivery-contato-error" error={errorContato} />
      </div>
    </div>
  )
}
