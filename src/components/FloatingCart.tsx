import { ShoppingCart } from 'lucide-react'

interface FloatingCartProps {
  quantidadeTotal: number
}

export function FloatingCart({ quantidadeTotal }: FloatingCartProps) {
  if (quantidadeTotal === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <button
        className="flex items-center gap-2 bg-[var(--color-primary)] text-white px-5 py-3 rounded-full shadow-lg hover:bg-[var(--color-secondary)] transition-colors"
        aria-label={`Carrinho com ${quantidadeTotal} itens`}
      >
        <ShoppingCart className="w-6 h-6" />
        <span className="font-semibold text-lg" role="status">
          {quantidadeTotal}
        </span>
      </button>
    </div>
  )
}
