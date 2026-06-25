import { AlertTriangle, X } from 'lucide-react'
import { Mesa } from '../../types'

interface MesaDeleteConfirmProps {
  mesa: Mesa | null
  temPedidosAtivos: boolean
  onFechar: () => void
  onConfirmar: () => void
}

export function MesaDeleteConfirm({ mesa, temPedidosAtivos, onFechar, onConfirmar }: MesaDeleteConfirmProps) {
  if (!mesa) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onFechar} />
      <div className="relative bg-[var(--color-card-bg)] rounded-2xl shadow-2xl p-6 mx-4 max-w-sm w-full">
        <button onClick={onFechar} className="absolute top-3 right-3 p-1 rounded-lg hover:bg-[var(--color-placeholder-bg)]" aria-label="Fechar">
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-red-600" />
          </div>

          <div>
            <h3 className="font-sora text-lg font-bold text-[var(--color-text-primary)] mb-1">
              Excluir Mesa
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Tem certeza que deseja excluir a mesa <strong>{mesa.identificador}</strong>?
            </p>
            {temPedidosAtivos && (
              <p className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded-lg">
                Esta mesa possui pedidos em andamento. Cancele os pedidos antes de excluí-la.
              </p>
            )}
          </div>

          <div className="flex gap-3 w-full">
            <button
              onClick={onFechar}
              className="flex-1 py-3 px-4 rounded-lg border border-[var(--color-border)] text-[var(--color-text-primary)] font-medium hover:bg-[var(--color-placeholder-bg)] transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={onConfirmar}
              disabled={temPedidosAtivos}
              className="flex-1 py-3 px-4 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Excluir
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
