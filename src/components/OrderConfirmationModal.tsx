import { useNavigate } from 'react-router-dom'

interface OrderConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function OrderConfirmationModal({ isOpen, onClose }: OrderConfirmationModalProps) {
  const navigate = useNavigate()

  if (!isOpen) return null

  const handleVerPedidos = () => {
    onClose()
    navigate('/pedidos')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-sm mx-4 p-6 rounded-2xl bg-[var(--color-background)] shadow-2xl animate-in zoom-in-95 fade-in duration-300 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
          Pedido enviado!
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] mb-6">
          Em instantes você receberá uma mensagem via WhatsApp do estabelecimento confirmando seu pedido e informando o valor do frete.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleVerPedidos}
            className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] transition-all duration-200"
          >
            Ver meus pedidos
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl font-semibold text-[var(--color-text-secondary)] bg-[var(--color-border)] hover:bg-[var(--color-text-secondary)] hover:text-white transition-all duration-200"
          >
            Continuar comprando
          </button>
        </div>
      </div>
    </div>
  )
}
