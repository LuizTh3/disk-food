import { Categoria } from '../types'

interface CategoryTagsProps {
  categorias: Categoria[]
  activeId: string | null
  onSelect: (id: string) => void
}

export function CategoryTags({ categorias, activeId, onSelect }: CategoryTagsProps) {
  return (
    <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
      <div
        className="flex gap-2 sm:justify-center w-full"
        role="tablist"
        aria-label="Categorias do cardápio"
      >
        {categorias.map((categoria) => {
          const isActive = activeId === categoria.id
          return (
            <button
              key={categoria.id}
              onClick={() => onSelect(categoria.id)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all
                ${isActive
                  ? 'bg-[var(--color-primary)] text-white shadow-md'
                  : 'bg-[var(--color-card-bg)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                }
              `}
              role="tab"
              aria-selected={isActive}
              aria-controls={`section-${categoria.id}`}
              id={`tab-${categoria.id}`}
            >
              {categoria.nome}
            </button>
          )
        })}
      </div>
    </div>
  )
}
