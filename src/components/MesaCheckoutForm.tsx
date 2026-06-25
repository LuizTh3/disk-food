import { useMesas } from '../hooks/useMesas'
import { Table2, Check } from 'lucide-react'
import { aplicarMascaraTelefone, extrairDigitosTelefone } from '../utils/formatters'

interface MesaCheckoutFormProps {
  mesaId: string | null
  nomeCliente: string
  contato: string
  errorContato?: string
  onSelectMesa: (mesaId: string, identificador: string) => void
  onChangeNome: (value: string) => void
  onChangeContato: (value: string) => void
}

export function MesaCheckoutForm({
  mesaId,
  nomeCliente,
  contato,
  errorContato,
  onSelectMesa,
  onChangeNome,
  onChangeContato,
}: MesaCheckoutFormProps) {
  const { mesas, loading } = useMesas()
  const sorted = [...mesas].sort((a, b) => a.ordem - b.ordem)

  const handleContatoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitos = extrairDigitosTelefone(e.target.value)
    const mascarado = aplicarMascaraTelefone(digitos)
    onChangeContato(mascarado)
  }

  if (loading) {
    return <div className="text-sm text-[var(--color-text-secondary)] py-4 text-center">Carregando mesas...</div>
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
          Selecione a Mesa <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {sorted.map((mesa) => (
            <button
              key={mesa.id}
              type="button"
              onClick={() => onSelectMesa(mesa.id, mesa.identificador)}
              className={`flex items-center justify-between gap-2 p-3 rounded-xl border-2 transition-all ${
                mesaId === mesa.id
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                  : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Table2 className={`w-4 h-4 ${mesaId === mesa.id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`} />
                <span className={`text-sm font-medium ${mesaId === mesa.id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-primary)]'}`}>
                  {mesa.identificador}
                </span>
              </div>
              {mesaId === mesa.id && (
                <Check className="w-4 h-4 text-[var(--color-primary)]" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="mesa-nome" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Nome do Cliente
        </label>
        <input
          id="mesa-nome"
          type="text"
          value={nomeCliente}
          onChange={(e) => onChangeNome(e.target.value)}
          placeholder="Seu nome"
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="mesa-contato" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Contato <span className="text-red-500">*</span>
        </label>
        <input
          id="mesa-contato"
          type="tel"
          value={contato}
          onChange={handleContatoChange}
          placeholder="68 99999-9999"
          maxLength={13}
          aria-required="true"
          aria-describedby={errorContato ? 'mesa-contato-error' : undefined}
          className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        {errorContato && (
          <p id="mesa-contato-error" role="alert" className="mt-1 text-sm text-red-600">{errorContato}</p>
        )}
      </div>
    </div>
  )
}
