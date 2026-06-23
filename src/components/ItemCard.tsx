import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { ItemCardapio, SelecaoDinamicaCarrinho } from '../types'
import { useCartStore } from '../store/cartStore'
import { ProductDetailModal } from './ProductDetailModal'
import { DynamicProductModal } from './cliente/DynamicProductModal'

interface ItemCardProps {
  item: ItemCardapio
}

export function ItemCard({ item }: ItemCardProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [dynamicModalOpen, setDynamicModalOpen] = useState(false)
  const quantidade = useCartStore((state) => state.obterQuantidade(item.id))
  const adicionar = useCartStore((state) => state.adicionar)
  const remover = useCartStore((state) => state.remover)
  const adicionarProdutoDinamico = useCartStore((state) => state.adicionarProdutoDinamico)

  const precoBaseFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(item.preco)

  const menorPrecoVariacao = item.temVariacoes && item.variacoes?.length
    ? Math.min(...item.variacoes.map((v) => v.preco))
    : null

  const menorPrecoVariacaoFormatado = menorPrecoVariacao !== null
    ? new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(menorPrecoVariacao)
    : null

  const ehDinamico = item.tipo === 'dinamico'

  const handleClickProduct = () => {
    if (ehDinamico) {
      setDynamicModalOpen(true)
    } else {
      setModalOpen(true)
    }
  }

  const handleAddClick = () => {
    if (item.temVariacoes && item.variacoes && item.variacoes.length > 0) {
      setModalOpen(true)
    } else if (ehDinamico) {
      setDynamicModalOpen(true)
    } else {
      adicionar(item.id, 1)
    }
  }

  const handleAdicionarDoModal = (payload: { itemId: string; quantidade: number; nomeVariacao?: string; precoUnitario: number }) => {
    adicionar(payload.itemId, payload.quantidade, payload.nomeVariacao, payload.precoUnitario)
    setModalOpen(false)
  }

  const handleAdicionarDinamico = (selecoes: SelecaoDinamicaCarrinho[], precoTotal: number) => {
    adicionarProdutoDinamico(item.id, item.nome, item.preco, selecoes, precoTotal)
    setDynamicModalOpen(false)
  }

  return (
    <>
      <div className="bg-[var(--color-card-bg)] rounded-xl shadow-sm border border-[var(--color-border)] overflow-hidden flex flex-col">
        {item.imagem && (
          <div
            className="w-full h-40 overflow-hidden cursor-pointer"
            onClick={handleClickProduct}
          >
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
          <h3
            className="font-sora font-semibold text-[var(--color-text-primary)] mb-1 cursor-pointer hover:text-[var(--color-primary)] transition-colors"
            onClick={handleClickProduct}
          >
            {item.nome}
          </h3>
          {item.descricao && (
            <p
              className="text-sm text-[var(--color-text-secondary)] mb-2 line-clamp-2 cursor-pointer"
              onClick={handleClickProduct}
            >
              {item.descricao}
            </p>
          )}

            <div className="flex items-center justify-between mt-auto pt-2">
              <span className="font-semibold text-[var(--color-primary)] text-lg">
                {menorPrecoVariacaoFormatado
                  ? <>a partir de {menorPrecoVariacaoFormatado}</>
                  : ehDinamico
                    ? <>a partir de {precoBaseFormatado}</>
                    : precoBaseFormatado}
              </span>

            <div className="flex items-center gap-2">
              {!item.temVariacoes && !ehDinamico && quantidade > 0 && (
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
                onClick={handleAddClick}
                className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-secondary)] transition-colors"
                aria-label={`Adicionar ${item.temVariacoes ? 'e selecionar variacao de' : '1 unidade de'} ${item.nome}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {ehDinamico ? (
        <DynamicProductModal
          item={item}
          isOpen={dynamicModalOpen}
          onClose={() => setDynamicModalOpen(false)}
          onAdicionar={handleAdicionarDinamico}
        />
      ) : (
        <ProductDetailModal
          item={item}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onAdicionar={handleAdicionarDoModal}
        />
      )}
    </>
  )
}
