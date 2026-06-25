import { LogOut, X } from 'lucide-react'

interface LogoutConfirmModalProps {
  aberto: boolean
  onFechar: () => void
  onConfirmar: () => void
}

export function LogoutConfirmModal({ aberto, onFechar, onConfirmar }: LogoutConfirmModalProps) {
  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="alertdialog"
      aria-modal="true"
      aria-label="Confirmação de saída"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onFechar}
        role="button"
        aria-label="Fechar"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onFechar() }}
      />

      <div className="relative bg-[var(--color-card-bg)] rounded-2xl shadow-2xl p-6 mx-4 max-w-sm w-full">
        <button
          onClick={onFechar}
          className="absolute top-3 right-3 p-1 rounded-lg hover:bg-[var(--color-placeholder-bg)] transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5 text-[var(--color-text-secondary)]" />
        </button>

        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
            <LogOut className="w-7 h-7 text-red-600" />
          </div>

          <div>
            <h2 className="font-sora text-lg font-bold text-[var(--color-text-primary)] mb-1">
              Sair da conta
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Tem certeza que deseja sair?
            </p>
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
              className="flex-1 py-3 px-4 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
