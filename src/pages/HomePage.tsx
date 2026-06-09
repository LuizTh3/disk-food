import { useState } from 'react'
import { Header } from '../components/Header'
import { CategoryTags } from '../components/CategoryTags'
import { CategorySection } from '../components/CategorySection'
import { FloatingCart } from '../components/FloatingCart'
import { SkeletonLoader } from '../components/SkeletonLoader'
import { Layout } from '../components/Layout'
import { useStoreData } from '../hooks/useStoreData'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useCartStore } from '../store/cartStore'

export default function HomePage() {
  const data = useStoreData()
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const itensCarrinho = useCartStore((state) => state.itens)
  const quantidadeTotal = itensCarrinho.reduce((acc, item) => acc + item.quantidade, 0)

  // Calcular categoryIds de forma segura antes de qualquer early return
  // para garantir que useScrollSpy seja chamado consistentemente em toda renderização
  const categoryIds = data
    ? data.categorias
        .filter((cat) => data.itens.some((item) => item.categoriaId === cat.id && item.disponivel))
        .sort((a, b) => a.ordem - b.ordem)
        .map((cat) => cat.id)
    : []

  const spyActiveId = useScrollSpy(categoryIds)

  if (!data) {
    return (
      <Layout>
        <div className="p-4">
          <SkeletonLoader type="header" />
          <div className="mt-4 space-y-4">
            <SkeletonLoader type="category" />
            <SkeletonLoader type="item" />
            <SkeletonLoader type="item" />
          </div>
        </div>
      </Layout>
    )
  }

  const { estabelecimento, categorias, itens } = data

  // Filtrar apenas categorias com itens disponíveis
  const categoriasComItens = categorias
    .filter((cat) => itens.some((item) => item.categoriaId === cat.id && item.disponivel))
    .sort((a, b) => a.ordem - b.ordem)

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId)
    const element = document.getElementById(categoryId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <Layout>
      <Header estabelecimento={estabelecimento} />

      {/* Barra de categorias sticky */}
      <div className="sticky top-0 z-30 bg-[var(--color-background)]/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <CategoryTags
          categorias={categoriasComItens}
          activeId={activeCategory || spyActiveId}
          onSelect={handleCategoryClick}
        />
      </div>

      {/* Seções de categorias */}
      <div className="px-4 py-4 space-y-8">
        {categoriasComItens.map((categoria) => {
          const itensCategoria = itens.filter(
            (item) => item.categoriaId === categoria.id && item.disponivel
          )

          return (
            <CategorySection
              key={categoria.id}
              id={categoria.id}
              categoria={categoria}
              itens={itensCategoria}
            />
          )
        })}
      </div>

      {/* Carrinho flutuante */}
      <FloatingCart quantidadeTotal={quantidadeTotal} />
    </Layout>
  )
}
