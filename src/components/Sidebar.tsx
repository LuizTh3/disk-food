import { X, Home } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  if (!isOpen) return null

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

        <div className="p-4">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium transition-colors"
            onClick={onClose}
          >
            <Home className="w-5 h-5" />
            <span>Início</span>
          </a>
        </div>
      </nav>
    </div>
  )
}
