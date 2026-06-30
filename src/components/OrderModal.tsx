import { ReactNode, useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

export function OrderModal({ isOpen, onClose, children, footer }: OrderModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement
      document.body.style.overflow = 'hidden'
      closeButtonRef.current?.focus()
    } else {
      document.body.style.overflow = ''
      previousFocusRef.current?.focus()
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }

      if (event.key === 'Tab') {
        const focusableElements = panelRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusableElements || focusableElements.length === 0) return

        const firstElement = focusableElements[0] as HTMLElement
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault()
          lastElement.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Painel do modal */}
      <div
        ref={panelRef}
        className="relative w-full h-full sm:h-auto sm:max-w-lg sm:max-h-[90vh] sm:mx-auto sm:rounded-2xl bg-[var(--color-background)] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 fade-in duration-300"
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--color-border)] flex-shrink-0">
          <div>
            <h2 id="modal-title" className="text-lg font-bold text-[var(--color-text-primary)]">
              Finalizar Pedido
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Revise seu pedido e informe os dados
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[var(--color-border)] transition-colors"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5 text-[var(--color-text-primary)]" />
          </button>
        </div>

        {/* Conteúdo scrollável */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {children}
        </div>

        {/* Footer fixo (ex.: botão de envio) */}
        {footer && (
          <div className="flex-shrink-0 px-4 py-4 border-t border-[var(--color-border)] bg-[var(--color-background)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
