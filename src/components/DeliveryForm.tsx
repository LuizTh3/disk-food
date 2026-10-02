import { FormValidation } from './FormValidation'

interface DeliveryFormProps {
  bairro: string
  logradouro: string
  numero: string
  pontoReferencia: string
  errorEndereco?: string
  onChangeBairro: (value: string) => void
  onChangeLogradouro: (value: string) => void
  onChangeNumero: (value: string) => void
  onChangePontoReferencia: (value: string) => void
  onBlurEndereco: () => void
}

export function DeliveryForm({
  bairro,
  logradouro,
  numero,
  pontoReferencia,
  errorEndereco,
  onChangeBairro,
  onChangeLogradouro,
  onChangeNumero,
  onChangePontoReferencia,
  onBlurEndereco,
}: DeliveryFormProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
        Endereço de Entrega
      </h3>

      <div>
        <label htmlFor="delivery-bairro" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Bairro <span className="text-red-500">*</span>
        </label>
        <input
          id="delivery-bairro"
          type="text"
          value={bairro}
          onChange={(e) => onChangeBairro(e.target.value)}
          onBlur={onBlurEndereco}
          placeholder="Ex: Centro"
          aria-required="true"
          aria-describedby={errorEndereco ? 'delivery-endereco-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="delivery-logradouro" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Rua <span className="text-red-500">*</span>
        </label>
        <input
          id="delivery-logradouro"
          type="text"
          value={logradouro}
          onChange={(e) => onChangeLogradouro(e.target.value)}
          onBlur={onBlurEndereco}
          placeholder="Rua, avenida, travessa..."
          aria-required="true"
          aria-describedby={errorEndereco ? 'delivery-endereco-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="delivery-numero" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Número <span className="text-red-500">*</span>
        </label>
        <input
          id="delivery-numero"
          type="text"
          value={numero}
          onChange={(e) => onChangeNumero(e.target.value)}
          onBlur={onBlurEndereco}
          placeholder="Ex: 2411"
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
    </div>
  )
}
