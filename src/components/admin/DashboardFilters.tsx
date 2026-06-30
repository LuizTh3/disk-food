import { useState } from 'react'
import { Search, X } from 'lucide-react'

interface DashboardFiltersProps {
  dataInicio: Date | undefined
  dataFim: Date | undefined
  onDataInicioChange: (d: Date | undefined) => void
  onDataFimChange: (d: Date | undefined) => void
}

export function DashboardFilters({
  dataInicio,
  dataFim,
  onDataInicioChange,
  onDataFimChange,
}: DashboardFiltersProps) {
  const [mostrarFiltros, setMostrarFiltros] = useState(false)

  const limpar = () => {
    onDataInicioChange(undefined)
    onDataFimChange(undefined)
  }

  const temFiltro = !!dataInicio || !!dataFim

  return (
    <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setMostrarFiltros(!mostrarFiltros)}
          className="flex items-center gap-2 text-sm font-medium text-[var(--admin-text)] hover:text-[var(--admin-primary)] transition-colors"
        >
          <Search className="w-4 h-4" />
          Filtros
          {temFiltro && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-[var(--admin-primary)] text-white">
              Ativo
            </span>
          )}
        </button>
        {temFiltro && (
          <button
            onClick={limpar}
            className="flex items-center gap-1 text-sm text-[var(--admin-text-secondary)] hover:text-red-500 transition-colors"
          >
            <X className="w-4 h-4" />
            Limpar
          </button>
        )}
      </div>

      {mostrarFiltros && (
        <div className="flex flex-wrap items-end gap-4 mt-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[var(--admin-text-secondary)]">
              Data Início
            </label>
            <input
              type="date"
              value={dataInicio ? dataInicio.toISOString().split('T')[0] : ''}
              onChange={(e) =>
                onDataInicioChange(e.target.value ? new Date(e.target.value) : undefined)
              }
              className="px-3 py-2 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] text-sm text-[var(--admin-text)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-primary)]"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[var(--admin-text-secondary)]">
              Data Fim
            </label>
            <input
              type="date"
              value={dataFim ? dataFim.toISOString().split('T')[0] : ''}
              onChange={(e) =>
                onDataFimChange(e.target.value ? new Date(e.target.value) : undefined)
              }
              className="px-3 py-2 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] text-sm text-[var(--admin-text)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-primary)]"
            />
          </div>
        </div>
      )}
    </div>
  )
}
