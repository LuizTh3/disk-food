import { Pencil, Trash2, Table2 } from 'lucide-react'
import { Mesa } from '../../types'

interface MesaListProps {
  mesas: Mesa[]
  onEditar: (mesa: Mesa) => void
  onExcluir: (mesa: Mesa) => void
}

export function MesaList({ mesas, onEditar, onExcluir }: MesaListProps) {
  if (mesas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-12 text-[var(--color-text-secondary)]">
        <Table2 className="w-10 h-10" />
        <p className="text-sm">Nenhuma mesa cadastrada.</p>
      </div>
    )
  }

  const sorted = [...mesas].sort((a, b) => a.ordem - b.ordem)

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((mesa) => (
        <div
          key={mesa.id}
          className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-card-bg)] border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center">
              <Table2 className="w-5 h-5 text-[var(--color-primary)]" />
            </div>
            <div>
              <p className="font-sora font-semibold text-[var(--color-text-primary)]">
                {mesa.identificador}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Ordem: {mesa.ordem}
              </p>
            </div>
          </div>

          <div className="flex gap-1">
            <button
              onClick={() => onEditar(mesa)}
              className="p-2 rounded-lg hover:bg-[var(--color-placeholder-bg)] text-[var(--color-text-secondary)] transition-colors"
              aria-label={`Editar mesa ${mesa.identificador}`}
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onExcluir(mesa)}
              className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
              aria-label={`Excluir mesa ${mesa.identificador}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
