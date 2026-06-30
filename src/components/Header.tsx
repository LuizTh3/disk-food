import { useState } from 'react'
import { Menu, Clock, Sun, Moon, CheckCircle, XCircle } from 'lucide-react'
import { Estabelecimento } from '../types'
import { StoreInfoModal } from './StoreInfoModal'
import { Sidebar } from './Sidebar'
import { useTheme } from '../hooks/useTheme'

interface HeaderProps {
  estabelecimento: Estabelecimento
  onOpenLogin?: () => void
}

export function Header({ estabelecimento, onOpenLogin }: HeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const { theme, toggle } = useTheme()
  return (
    <>
      <header className="bg-[var(--color-card-bg)] shadow-sm transition-colors duration-300">
        {/* Barra superior: menu + botão de tema */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-[var(--color-placeholder-bg)] transition-colors"
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6 text-[var(--color-primary)]" />
          </button>

          <button
            onClick={toggle}
            className="p-2 rounded-lg hover:bg-[var(--color-placeholder-bg)] transition-colors"
            aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
            title={theme === 'light' ? 'Tema escuro' : 'Tema claro'}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-[var(--color-text-secondary)]" />
            ) : (
              <Sun className="w-5 h-5 text-[var(--color-warning)]" />
            )}
          </button>
        </div>

        {/* Imagem e informações do estabelecimento */}
        <div className="px-4 pb-6 flex flex-col items-center text-center">
          <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-[var(--color-primary)] shadow-lg mb-4">
            <img
              src="/frutos.jpeg"
              alt={`Logo do ${estabelecimento.nome}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                const parent = target.parentElement
                if (parent) {
                  parent.innerHTML = '<div class="w-full h-full bg-[var(--color-placeholder-bg)] flex items-center justify-center"><span class="text-4xl font-bold text-[var(--color-primary)]">F</span></div>'
                }
              }}
            />
          </div>

          <h1 className="font-sora text-2xl font-bold text-[var(--color-text-primary)] mb-1">
            {estabelecimento.nome}
          </h1>
          <p className="text-[var(--color-text-secondary)] text-sm mb-3">
            {estabelecimento.subtitulo}
          </p>

          {/* Informações de funcionamento - clicável */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 text-sm text-[var(--color-primary)] hover:underline transition-colors"
            aria-label="Ver informações de funcionamento"
          >
            <Clock className="w-4 h-4" />
            <span>{estabelecimento.horarioFuncionamento}</span>
          </button>
          {/* Status Aberto/Fechado */}
          <div className={`flex items-center gap-1.5 mb-2 ${estabelecimento.aberto ? 'text-green-500' : 'text-red-500'}`}>
            {estabelecimento.aberto ? (
              <CheckCircle className="w-4 h-4" aria-hidden="true" />
            ) : (
              <XCircle className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="text-sm font-semibold">
              {estabelecimento.aberto ? 'Aberto' : 'Fechado'}
            </span>
          </div>
        </div>
      </header>

      <StoreInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        estabelecimento={estabelecimento}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenLogin={onOpenLogin}
      />
    </>
  )
}
