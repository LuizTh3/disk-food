import { FormValidation } from './FormValidation'

interface CustomerInfoProps {
  nome: string
  observacoes: string
  errorNome?: string
  onChangeNome: (value: string) => void
  onChangeObservacoes: (value: string) => void
  onBlurNome: () => void
}

export function CustomerInfo({
  nome,
  observacoes,
  errorNome,
  onChangeNome,
  onChangeObservacoes,
  onBlurNome,
}: CustomerInfoProps) {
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
