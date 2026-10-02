import { useMesas } from '../hooks/useMesas'
import { Table2, Check } from 'lucide-react'

interface MesaCheckoutFormProps {
  mesaId: string | null
  onSelectMesa: (mesaId: string, identificador: string) => void
}

export function MesaCheckoutForm({
  mesaId,
  onSelectMesa,
}: MesaCheckoutFormProps) {
  const { mesas, loading } = useMesas()
  const sorted = [...mesas].sort((a, b) => a.ordem - b.ordem)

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
    </div>
  )
}
