import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronLeft } from 'lucide-react'
import { usePedidos } from '../hooks/usePedidos'
import { useAuth } from '../hooks/useAuth'
import { OrderHistoryItem } from './OrderHistoryItem'
import { EmptyOrderState } from './EmptyOrderState'
import { LoginModal } from './LoginModal'
import { useState } from 'react'

export function OrderHistory() {
  const navigate = useNavigate()
  const { isLoggedIn } = useAuth()
  const { ultimoPedido, historico, loading, error, hasMore, loadMore } = usePedidos()
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(!isLoggedIn)

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[var(--color-background)]">
        <div className="mx-auto max-w-3xl w-full min-w-[340px] relative">
          <div className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)]">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-lg hover:bg-[var(--color-border)] transition-colors"
              aria-label="Voltar"
            >
              <ArrowLeft className="w-5 h-5 text-[var(--color-text-primary)]" />
            </button>
            <h1 className="text-lg font-bold text-[var(--color-text-primary)]">Meus Pedidos</h1>
          </div>
          <LoginModal
            isOpen={isLoginModalOpen}
            onClose={() => {
              setIsLoginModalOpen(false)
              navigate('/')
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="mx-auto max-w-3xl w-full min-w-[340px] relative">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)]">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-lg hover:bg-[var(--color-border)] transition-colors"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-5 h-5 text-[var(--color-text-primary)]" />
          </button>
          <h1 className="text-lg font-bold text-[var(--color-text-primary)]">Meus Pedidos</h1>
        </div>

        {/* Conteúdo */}
        <div className="p-4 space-y-6">
          {loading && historico.length === 0 && !ultimoPedido && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-primary)]" />
            </div>
          )}

          {error && (
            <div role="alert" className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              {error}
            </div>
          )}

          {!loading && !ultimoPedido && (
            <EmptyOrderState />
          )}

          {ultimoPedido && (
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide mb-3">
                Último Pedido
              </h2>
              <OrderHistoryItem pedido={ultimoPedido} destacado />
            </div>
          )}

          {historico.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide mb-3">
                Histórico
              </h2>
              <div className="space-y-3">
                {historico.map((pedido) => (
                  <OrderHistoryItem key={pedido.id} pedido={pedido} />
                ))}
              </div>

              {/* Paginação */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--color-border)]">
                <button
                  onClick={loadMore}
                  disabled={loading || !hasMore}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[var(--color-primary)]" />
                      Carregando...
                    </>
                  ) : (
                    <>
                      <ChevronLeft className="w-4 h-4" />
                      Carregar mais
                    </>
                  )}
                </button>

                {!hasMore && historico.length > 0 && (
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    Fim do histórico
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
