import { Categoria, ItemCardapio } from '../types'
import { ItemCard } from './ItemCard'

interface CategorySectionProps {
  id: string
  categoria: Categoria
  itens: ItemCardapio[]
}

export function CategorySection({ id, categoria, itens }: CategorySectionProps) {
  if (itens.length === 0) return null

  return (
    <section
      id={id}
      role="tabpanel"
      aria-labelledby={`tab-${categoria.id}`}
      className="scroll-mt-24"
    >
      <h2 className="font-sora text-xl font-bold text-[var(--color-text-primary)] mb-4">
        {categoria.nome}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {itens.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
