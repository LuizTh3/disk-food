import { X, Home, Package, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/userStore'
import { LogoutButton } from './cliente/LogoutButton'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  onOpenLogin?: () => void
}

export function Sidebar({ isOpen, onClose, onOpenLogin }: SidebarProps) {
  const navigate = useNavigate()
  const isLoggedIn = useUserStore((state) => state.isLoggedIn)

  if (!isOpen) return null

  const handlePedidosClick = () => {
    onClose()
    if (!isLoggedIn && onOpenLogin) {
      onOpenLogin()
    } else {
      navigate('/pedidos')
    }
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        role="button"
        aria-label="Fechar menu"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onClose()
          }
        }}
      />

      {/* Painel lateral */}
      <nav
        className="absolute left-0 top-0 h-full w-72 bg-[var(--color-sidebar-bg)] shadow-2xl transform transition-transform duration-250 ease-out animate-in slide-in-from-left"
        role="navigation"
        aria-label="Menu principal"
      >
        <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
          <h2 className="font-sora font-bold text-lg text-[var(--color-text-primary)]">
            Menu
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5 text-[var(--color-text-secondary)]" />
          </button>
        </div>

        <div className="p-4 space-y-2">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium transition-colors"
            onClick={onClose}
          >
            <Home className="w-5 h-5" />
            <span>Início</span>
          </a>

          <button
            onClick={handlePedidosClick}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[var(--color-primary)]/5 text-[var(--color-text-primary)] font-medium transition-colors text-left"
          >
            <Package className="w-5 h-5" />
            <span>Pedidos</span>
          </button>

          {isLoggedIn && (
            <>
              <hr className="border-[var(--color-border)] my-2" />
              <button
                onClick={() => { navigate('/perfil'); onClose() }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[var(--color-primary)]/5 text-[var(--color-text-primary)] font-medium transition-colors text-left"
              >
                <User className="w-5 h-5" />
                <span>Perfil</span>
              </button>
              <LogoutButton />
            </>
          )}
        </div>
      </nav>
    </div>
  )
}
