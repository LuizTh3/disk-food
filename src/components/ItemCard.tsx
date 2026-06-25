import { useState } from 'react'
import { Plus, Minus, ImageIcon } from 'lucide-react'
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
  const [imgError, setImgError] = useState(false)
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
      <div className="bg-[var(--color-card-bg)] rounded-xl shadow-sm border border-[var(--color-border)] overflow-hidden flex flex-row items-stretch">
        <div className="flex flex-col flex-1 p-4 gap-1">
          <h3
            className="font-sora font-semibold text-[var(--color-text-primary)] cursor-pointer hover:text-[var(--color-primary)] transition-colors"
            onClick={handleClickProduct}
          >
            {item.nome}
          </h3>
          {item.descricao && (
            <p
              className="text-sm text-[var(--color-text-secondary)] line-clamp-2 cursor-pointer"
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

        <div
          className="relative w-28 sm:w-28 aspect-square rounded-xl overflow-hidden cursor-pointer flex-shrink-0 self-center mr-3 my-3"
          onClick={handleClickProduct}
        >
          {item.imagem && !imgError ? (
            <img
              src={item.imagem}
              alt={item.nome}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[var(--color-card-bg)]">
              <ImageIcon className="w-8 h-8 text-[var(--color-text-secondary)]/30" />
            </div>
          )}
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
