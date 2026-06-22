import { Package } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function EmptyOrderState() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center mb-4">
        <Package className="w-10 h-10 text-[var(--color-primary)]" />
      </div>
      <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
        Você ainda não fez nenhum pedido
      </h3>
      <p className="text-sm text-[var(--color-text-secondary)] mb-6 max-w-xs">
        Explore nosso cardápio e faça seu primeiro pedido!
      </p>
      <button
        onClick={() => navigate('/')}
        className="px-6 py-3 rounded-xl font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] transition-all duration-200"
      >
        Ver cardápio
      </button>
    </div>
  )
}
