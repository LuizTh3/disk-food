import { useState } from 'react'
import { Store, Clock } from 'lucide-react'
import { Estabelecimento } from '../types'
import { StoreInfoModal } from './StoreInfoModal'
import { Sidebar } from './Sidebar'

interface HeaderProps {
  estabelecimento: Estabelecimento
}

export function Header({ estabelecimento }: HeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <>
      <header className="bg-[var(--color-card-bg)] shadow-sm">
        {/* Menu hamburguer */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Abrir menu"
          >
            <Store className="w-6 h-6 text-[var(--color-primary)]" />
          </button>
        </div>

        {/* Imagem e informações do estabelecimento */}
        <div className="px-4 pb-6 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[var(--color-primary)] shadow-lg mb-4">
            <img
              src={estabelecimento.imagemPerfil}
              alt={`Logo do ${estabelecimento.nome}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                target.parentElement!.innerHTML = '<div class="w-full h-full bg-[var(--color-placeholder-bg)] flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></div>'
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
      />
    </>
  )
}
