import { aplicarMascaraTelefone, extrairDigitosTelefone } from '../utils/formatters'
import { FormValidation } from './FormValidation'

interface CustomerInfoProps {
  nome: string
  contato?: string
  observacoes: string
  errorNome?: string
  errorContato?: string
  onChangeNome: (value: string) => void
  onChangeContato?: (value: string) => void
  onChangeObservacoes: (value: string) => void
  onBlurNome: () => void
  onBlurContato?: () => void
}

export function CustomerInfo({
  nome,
  contato,
  observacoes,
  errorNome,
  errorContato,
  onChangeNome,
  onChangeContato,
  onChangeObservacoes,
  onBlurNome,
  onBlurContato,
}: CustomerInfoProps) {
  const handleContatoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!onChangeContato) return
    const digitos = extrairDigitosTelefone(e.target.value)
    const mascarado = aplicarMascaraTelefone(digitos)
    onChangeContato(mascarado)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
        Dados do Cliente
      </h3>

      <div>
        <label htmlFor="customer-nome" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Nome <span className="text-red-500">*</span>
        </label>
        <input
          id="customer-nome"
          type="text"
          value={nome}
          onChange={(e) => onChangeNome(e.target.value)}
          onBlur={onBlurNome}
          placeholder="Seu nome completo"
          aria-required="true"
          aria-describedby={errorNome ? 'customer-nome-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        <FormValidation id="customer-nome-error" error={errorNome} />
      </div>

      {onChangeContato && (
        <div>
          <label htmlFor="customer-contato" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
            Contato <span className="text-red-500">*</span>
          </label>
          <input
            id="customer-contato"
            type="tel"
            value={contato || ''}
            onChange={handleContatoChange}
            onBlur={onBlurContato}
            placeholder="68 99999-9999"
            maxLength={13}
            aria-required="true"
            aria-describedby={errorContato ? 'customer-contato-error' : undefined}
            className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
          />
          <FormValidation id="customer-contato-error" error={errorContato} />
        </div>
      )}

      <div>
        <label htmlFor="customer-observacoes" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Observações
        </label>
        <textarea
          id="customer-observacoes"
          value={observacoes}
          onChange={(e) => onChangeObservacoes(e.target.value)}
          placeholder="Alguma observação especial para o pedido?"
          rows={3}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors resize-none"
        />
      </div>
    </div>
  )
}
