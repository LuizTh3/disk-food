import { useState, useRef, useEffect } from 'react'
import { X, AlertTriangle } from 'lucide-react'

interface CancelOrderModalProps {
  aberto: boolean
  onFechar: () => void
  onConfirmar: (motivo: string) => void
}

export function CancelOrderModal({ aberto, onFechar, onConfirmar }: CancelOrderModalProps) {
  const [motivo, setMotivo] = useState('')
  const [erro, setErro] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (aberto) {
      setMotivo('')
      setErro('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [aberto])

  const handleConfirmar = () => {
    if (!motivo.trim()) {
      setErro('Informe o motivo do cancelamento.')
      return
    }
    onConfirmar(motivo.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onFechar()
  }

  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label="Cancelar pedido"
      onKeyDown={handleKeyDown}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onFechar} />

      <div className="relative w-full max-w-md bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-2xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-[var(--admin-text)]">
              Cancelar pedido
            </h2>
          </div>
          <button onClick={onFechar} aria-label="Fechar" className="p-1 rounded-lg hover:bg-[var(--admin-border)]">
            <X className="w-5 h-5 text-[var(--admin-text-secondary)]" />
          </button>
        </div>

        <p className="text-sm text-[var(--admin-text-secondary)] mb-4">
          Tem certeza que deseja cancelar este pedido? Informe o motivo para registrar o cancelamento.
        </p>

        <div className="mb-4">
          <label
            htmlFor="cancelar-motivo"
            className="block text-sm font-medium text-[var(--admin-text)] mb-1"
          >
            Motivo do cancelamento <span className="text-red-500">*</span>
          </label>
          <input
            ref={inputRef}
            id="cancelar-motivo"
            type="text"
            value={motivo}
            onChange={(e) => {
              setMotivo(e.target.value)
              if (erro) setErro('')
            }}
            placeholder="Ex.: Cliente desistiu, item em falta..."
            aria-required="true"
            aria-describedby={erro ? 'cancelar-motivo-erro' : undefined}
            className="w-full px-3 py-2.5 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)] placeholder:text-[var(--admin-text-secondary)] focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
          />
          {erro && (
            <p id="cancelar-motivo-erro" role="alert" className="text-sm text-red-500 mt-1 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              {erro}
            </p>
          )}
        </div>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onFechar}
            className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
          >
            Voltar
          </button>
          <button
            onClick={handleConfirmar}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
          >
            Confirmar cancelamento
          </button>
        </div>
      </div>
    </div>
  )
}
