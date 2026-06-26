import { X } from 'lucide-react'

interface ConfirmDialogProps {
  aberto: boolean
  titulo: string
  descricao: string
  onConfirmar: () => void
  onCancelar: () => void
  rotuloConfirmar?: string
  rotuloCancelar?: string
}

export function ConfirmDialog({
  aberto,
  titulo,
  descricao,
  onConfirmar,
  onCancelar,
  rotuloConfirmar = 'Sim',
  rotuloCancelar = 'Não',
}: ConfirmDialogProps) {
  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label={titulo}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCancelar} />

      <div className="relative w-full max-w-sm bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-2xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">{titulo}</h2>
          <button onClick={onCancelar} aria-label="Fechar" className="p-1 rounded-lg hover:bg-[var(--admin-border)]">
            <X className="w-5 h-5 text-[var(--admin-text-secondary)]" />
          </button>
        </div>

        <p className="text-sm text-[var(--admin-text-secondary)] mb-6">{descricao}</p>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancelar}
            className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
          >
            {rotuloCancelar}
          </button>
          <button
            onClick={onConfirmar}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            {rotuloConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}
