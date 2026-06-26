import { useEffect, useRef, useState, useMemo } from 'react'
import { X, Plus, Minus } from 'lucide-react'
import { ItemCardapio } from '../types'

interface ProductDetailModalProps {
  item: ItemCardapio
  isOpen: boolean
  onClose: () => void
  onAdicionar: (payload: {
    itemId: string
    quantidade: number
    nomeVariacao?: string
    precoUnitario: number
  }) => void
}

export function ProductDetailModal({
  item,
  isOpen,
  onClose,
  onAdicionar,
}: ProductDetailModalProps) {
  const [selectedVariacaoIndex, setSelectedVariacaoIndex] = useState<number>(0)
  const [quantidade, setQuantidade] = useState(1)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSelectedVariacaoIndex(0)
    setQuantidade(1)
  }, [item.id])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus()
    }
  }, [isOpen])

  const selectedPreco = useMemo(() => {
    if (item.temVariacoes && item.variacoes?.[selectedVariacaoIndex]) {
      return item.variacoes[selectedVariacaoIndex].preco
    }
    return item.preco
  }, [item, selectedVariacaoIndex])

  const precoTotal = selectedPreco * quantidade

  const formatarPreco = (value: number) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)

  const handleAdicionar = () => {
    if (!item.disponivel) return
    const variacaoSelecionada = item.variacoes?.[selectedVariacaoIndex]
    onAdicionar({
      itemId: item.temVariacoes && variacaoSelecionada
        ? `${item.id}__var_${selectedVariacaoIndex}`
        : item.id,
      quantidade,
      nomeVariacao: variacaoSelecionada
        ? `${variacaoSelecionada.quantidade}${variacaoSelecionada.unidade}`
        : undefined,
      precoUnitario: selectedPreco,
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={item.nome}
        tabIndex={-1}
        className="bg-[var(--color-card-bg)] w-full h-full sm:h-auto sm:max-w-lg sm:max-h-[85vh] sm:rounded-xl flex flex-col outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {item.imagem && (
            <div className="w-full h-64 sm:h-72 overflow-hidden">
              <img
                src={item.imagem}
                alt={item.nome}
                className="w-full h-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pt-4 pb-4">
          <h2 className="font-sora font-semibold text-xl text-[var(--color-text-primary)] mb-1">
            {item.nome}
          </h2>
          {item.descricao && (
            <p className="text-sm text-[var(--color-text-secondary)] mb-5 leading-relaxed">
              {item.descricao}
            </p>
          )}

          {item.temVariacoes && (
            <div className="mb-5">
              <p className="font-medium text-sm text-[var(--color-text-primary)] mb-3">
                Variações
              </p>
              <div role="radiogroup" aria-label="Opções de variação">
                {item.variacoes?.map((v, index) => (
                  <label
                    key={index}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg border cursor-pointer transition-colors mb-2 ${
                      selectedVariacaoIndex === index
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5'
                        : 'border-[var(--color-border)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name={`variacao-${item.id}`}
                        checked={selectedVariacaoIndex === index}
                        onChange={() => setSelectedVariacaoIndex(index)}
                        className="accent-[var(--color-primary)]"
                      />
                      <span className="text-sm text-[var(--color-text-primary)]">
                        {v.quantidade}{v.unidade}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {formatarPreco(v.preco)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mb-2">
            <p className="font-medium text-sm text-[var(--color-text-primary)] mb-3">
              Quantidade
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
                disabled={quantidade <= 1}
                className="w-10 h-10 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Diminuir quantidade"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-8 text-center font-semibold text-lg text-[var(--color-text-primary)]">
                {quantidade}
              </span>
              <button
                onClick={() => setQuantidade(quantidade + 1)}
                className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-secondary)] transition-colors"
                aria-label="Aumentar quantidade"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[var(--color-border)]">
          <button
            onClick={handleAdicionar}
            disabled={!item.disponivel}
            className="w-full py-4 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-base hover:bg-[var(--color-secondary)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Adicionar — {formatarPreco(precoTotal)}
          </button>
        </div>
      </div>
    </div>
  )
}
