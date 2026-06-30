import { useEffect, useRef } from 'react'
import { X, Plus, Minus, Info } from 'lucide-react'
import { ItemCardapio, Subcategoria, SelecaoDinamicaCarrinho } from '../../types'
import { useDynamicProductModal } from '../../hooks/useDynamicProductModal'

interface DynamicProductModalProps {
  item: ItemCardapio
  isOpen: boolean
  onClose: () => void
  onAdicionar: (selecoes: SelecaoDinamicaCarrinho[], precoTotal: number) => void
}

export function DynamicProductModal({
  item,
  isOpen,
  onClose,
  onAdicionar,
}: DynamicProductModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const subcategorias = (item.subcategorias || [])
    .filter((s) => s.ativo !== false)
    .map((s) => ({
      ...s,
      itens: s.itens.filter((i) => i.ativo !== false),
    }))

  const {
    selecoes,
    getTotalSelecionado,
    isLimitAtingido,
    isItemGratuito,
    incrementar,
    decrementar,
    getPrecoTotal,
    getSelecoesParaCarrinho,
    temSelecao,
    limpar,
  } = useDynamicProductModal(item.id, item.preco, subcategorias)

  useEffect(() => {
    if (isOpen) {
      limpar()
    }
  }, [isOpen, item.id, limpar])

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

  const formatarPreco = (value: number) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)

  const handleIncrementar = (sub: Subcategoria, itemId: string) => {
    incrementar(sub.id, itemId)
  }

  const handleAdicionar = () => {
    const selecoes = getSelecoesParaCarrinho()
    const total = getPrecoTotal()
    onAdicionar(selecoes, item.preco + total)
    onClose()
  }

  if (!isOpen) return null

  const mostrarEstadoVazio = subcategorias.length === 0
  const totalFinal = item.preco + getPrecoTotal()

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

        <div className="flex-1 overflow-y-auto px-6 pt-4 pb-4 modal-scroll">
          <h2 className="font-sora font-semibold text-xl text-[var(--color-text-primary)] mb-1">
            {item.nome}
          </h2>
          {item.descricao && (
            <p className="text-sm text-[var(--color-text-secondary)] mb-5 leading-relaxed">
              {item.descricao}
            </p>
          )}

          <p className="text-sm font-medium text-[var(--color-primary)] mb-4">
            Base: {formatarPreco(item.preco)}
          </p>

          {mostrarEstadoVazio ? (
            <div className="flex flex-col items-center justify-center py-12 text-center" role="status">
              <Info className="w-10 h-10 text-[var(--color-text-secondary)] mb-3" />
              <p className="text-sm text-[var(--color-text-secondary)]">
                Este produto não possui itens disponíveis.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {subcategorias.map((sub) => {
                const totalSelecionado = getTotalSelecionado(sub.id)
                const limitAtingido = isLimitAtingido(sub.id)
                const bloqueada = sub.limite === 0

                return (
                  <div key={sub.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-sm text-[var(--color-text-primary)]">
                          {sub.titulo}
                        </h3>
                        {bloqueada && (
                          <span className="text-xs text-[var(--color-text-secondary)] italic">
                            (indisponível)
                          </span>
                        )}
                      </div>
                      {!bloqueada && (
                        <span className="text-xs text-[var(--color-text-secondary)]">
                          {totalSelecionado}/{sub.limite}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {sub.itens.map((subItem) => {
                        const qtd = selecoes[subItem.id] || 0
                        const gratisSempre = subItem.valor === 0
                        const gratisDinamico = isItemGratuito(sub.id, subItem.id)
                        const mostrarGratis = (gratisSempre || gratisDinamico) && sub.modo !== 'gratuito'
                        const mostrarPreco = subItem.valor > 0 && sub.modo !== 'gratuito' && !gratisDinamico

                        return (
                          <div
                            key={subItem.id}
                            className={`flex items-center justify-between px-4 py-3 rounded-lg border transition-colors ${
                              qtd > 0
                                ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5'
                                : 'border-[var(--color-border)]'
                            } ${bloqueada ? 'opacity-50' : ''}`}
                          >
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <span className="text-sm text-[var(--color-text-primary)] truncate">
                                {subItem.nome}
                              </span>
                              {mostrarPreco && (
                                <span className="text-xs font-medium text-[var(--color-primary)] shrink-0">
                                  {formatarPreco(subItem.valor)}
                                </span>
                              )}
                              {mostrarGratis && (
                                <span className="text-xs text-green-500 shrink-0">
                                  Grátis
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0 ml-3">
                              {qtd > 0 && (
                                <>
                                  <button
                                    onClick={() => decrementar(subItem.id)}
                                    className="w-7 h-7 rounded-full border border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-colors text-sm"
                                    aria-label={`Remover 1 ${subItem.nome}`}
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="w-5 text-center font-semibold text-sm text-[var(--color-text-primary)]">
                                    {qtd}
                                  </span>
                                </>
                              )}
                              <button
                                onClick={() => handleIncrementar(sub, subItem.id)}
                                disabled={bloqueada || limitAtingido}
                                className="w-7 h-7 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-secondary)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm"
                                aria-label={`Adicionar 1 ${subItem.nome}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[var(--color-border)] space-y-3">
          {getPrecoTotal() > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Itens adicionais</span>
              <span className="font-medium text-[var(--color-text-primary)]">
                {formatarPreco(getPrecoTotal())}
              </span>
            </div>
          )}
          <button
            onClick={handleAdicionar}
            disabled={!temSelecao}
            className="w-full py-4 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-base hover:bg-[var(--color-secondary)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Adicionar — {formatarPreco(totalFinal)}
          </button>
        </div>
      </div>

    </div>
  )
}
