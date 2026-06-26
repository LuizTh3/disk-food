import { useState } from 'react'
import { X, Copy, Check } from 'lucide-react'

interface NoWhatsAppModalProps {
  aberto: boolean
  nomeCliente: string
  telefone: string
  onFechar: () => void
}

export function NoWhatsAppModal({ aberto, nomeCliente, telefone, onFechar }: NoWhatsAppModalProps) {
  const [copiado, setCopiado] = useState(false)

  const handleCopiar = async () => {
    try {
      await navigator.clipboard.writeText(telefone)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // Clipboard nao disponivel
    }
  }

  if (!aberto) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onFechar} />
      <div className="relative w-full max-w-sm bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-2xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">Cliente sem WhatsApp</h2>
          <button onClick={onFechar} aria-label="Fechar" className="p-1 rounded-lg hover:bg-[var(--admin-border)]">
            <X className="w-5 h-5 text-[var(--admin-text-secondary)]" />
          </button>
        </div>

        <p className="text-sm text-[var(--admin-text-secondary)] mb-4">
          Este cliente não possui WhatsApp cadastrado. Abaixo estão as informações para contato:
        </p>

        <div className="bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg p-4 mb-4 space-y-2">
          <div>
            <span className="text-xs text-[var(--admin-text-secondary)]">Nome</span>
            <p className="text-sm font-medium text-[var(--admin-text)]">{nomeCliente}</p>
          </div>
          <div>
            <span className="text-xs text-[var(--admin-text-secondary)]">Telefone</span>
            <p className="text-sm font-medium text-[var(--admin-text)]">{telefone}</p>
          </div>
        </div>

        <button
          onClick={handleCopiar}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
        >
          {copiado ? (
            <>
              <Check className="w-4 h-4" />
              Copiado!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copiar número
            </>
          )}
        </button>
      </div>
    </div>
  )
}
