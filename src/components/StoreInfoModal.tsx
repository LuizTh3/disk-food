import { X, Clock, MapPin, Phone } from 'lucide-react'
import { Estabelecimento } from '../types'

interface StoreInfoModalProps {
  isOpen: boolean
  onClose: () => void
  estabelecimento: Estabelecimento
}

export function StoreInfoModal({ isOpen, onClose, estabelecimento }: StoreInfoModalProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-[var(--color-card-bg)] rounded-2xl shadow-2xl max-w-sm w-full mx-4 p-6 transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2
            id="modal-title"
            className="font-sora text-xl font-bold text-[var(--color-text-primary)]"
          >
            Informações
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Fechar informações"
          >
            <X className="w-5 h-5 text-[var(--color-text-secondary)]" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">
                Horário de Funcionamento
              </h3>
              <p className="text-[var(--color-text-secondary)] text-sm">
                {estabelecimento.horarioFuncionamento}
              </p>
            </div>
          </div>

          {estabelecimento.informacoes && (
            <>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">
                    Endereço
                  </h3>
                  <p className="text-[var(--color-text-secondary)] text-sm whitespace-pre-line">
                    {estabelecimento.informacoes}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">
                    Contato
                  </h3>
                  <p className="text-[var(--color-text-secondary)] text-sm">
                    {estabelecimento.whatsapp}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
