import { Plus, Minus } from 'lucide-react'
import { ItemCardapio } from '../types'
import { useCartStore } from '../store/cartStore'

interface ItemCardProps {
  item: ItemCardapio
}

export function ItemCard({ item }: ItemCardProps) {
  const quantidade = useCartStore((state) => state.obterQuantidade(item.id))
  const adicionar = useCartStore((state) => state.adicionar)
  const remover = useCartStore((state) => state.remover)

  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(item.preco)

  return (
    <div className="bg-[var(--color-card-bg)] rounded-xl shadow-sm border border-[var(--color-border)] overflow-hidden flex flex-col">
      {item.imagem && (
        <div className="w-full h-40 overflow-hidden">
          <img
            src={item.imagem}
            alt={item.nome}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />
        </div>
      )}

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-sora font-semibold text-[var(--color-text-primary)] mb-1">
          {item.nome}
        </h3>
        {item.descricao && (
          <p className="text-sm text-[var(--color-text-secondary)] mb-2 line-clamp-2">
            {item.descricao}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="font-semibold text-[var(--color-primary)] text-lg">
            {precoFormatado}
          </span>

          <div className="flex items-center gap-2">
            {quantidade > 0 && (
              <>
                <button
                  onClick={() => remover(item.id)}
                  className="w-8 h-8 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-colors"
                  aria-label={`Remover 1 unidade de ${item.nome}`}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-semibold text-[var(--color-text-primary)]">
                  {quantidade}
                </span>
              </>
            )}
            <button
              onClick={() => adicionar(item.id)}
              className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-secondary)] transition-colors"
              aria-label={`Adicionar 1 unidade de ${item.nome}`}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
