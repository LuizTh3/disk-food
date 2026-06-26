import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { pedidoService } from '../services/pedidoService'
import { produtoService } from '../services/produtoService'
import { useCartStore } from '../store/cartStore'
import { Pedido, ItemCarrinho } from '../types'
import { formatarPreco, formatarStatusPedido, formatarDataPedido } from '../utils/formatters'
import { OrderDetailItem } from './OrderDetailItem'

export function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [pedido, setPedido] = useState<Pedido | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [adicionado, setAdicionado] = useState(false)
  const [imagensItens, setImagensItens] = useState<Record<string, string | null>>({})

  const adicionarItens = useCartStore((state) => state.adicionarItens)

  useEffect(() => {
    const buscar = async () => {
      if (!id) return
      setLoading(true)
      try {
        const p = await pedidoService.buscarPorId(id)
        if (p) {
          setPedido(p)
          // Resolver imagens dos produtos dinamicamente
          const produtos = await produtoService.list({ ativo: true })
          const mapaImagens: Record<string, string | null> = {}
          for (const item of p.itens) {
            const produto = produtos.find((prod) => prod.id === item.produtoId)
            mapaImagens[item.produtoId] = produto?.imagemUrl || null
          }
          setImagensItens(mapaImagens)
        } else {
          setError('Pedido não encontrado.')
        }
      } catch (e: any) {
        setError(e.message || 'Erro ao carregar pedido.')
      } finally {
        setLoading(false)
      }
    }
    buscar()
  }, [id])

  const handleAdicionarAoCarrinho = () => {
    if (!pedido) return

    const itensParaAdicionar: ItemCarrinho[] = pedido.itens.map((item) => ({
      itemId: item.produtoId,
      quantidade: item.quantidade,
      nomeVariacao: item.nomeVariacao,
      precoUnitario: item.precoUnitario,
      ...(item.precoBase != null ? { precoBase: item.precoBase } : {}),
      ...(item.itensFilhos && item.itensFilhos.length > 0
        ? {
            grupoId: `repetir_${item.produtoId}_${Date.now()}`,
            ehPaiDinamico: true,
            itensFilhos: item.itensFilhos.map((f) => ({
              grupoId: '',
              produtoId: item.produtoId,
              subcategoriaId: '',
              subcategoriaTitulo: f.subcategoriaTitulo,
              itemId: f.itemId,
              itemNome: f.itemNome,
              quantidade: f.quantidade,
              precoCobrado: f.precoCobrado,
              modo: f.modo as 'gratuito' | 'pago',
            })),
          }
        : {}),
    }))

    adicionarItens(itensParaAdicionar)
    setAdicionado(true)
    setTimeout(() => setAdicionado(false), 3000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-primary)]" />
      </div>
    )
  }

  if (error || !pedido) {
    return (
      <div className="min-h-screen bg-[var(--color-background)]">
        <div className="mx-auto max-w-3xl w-full min-w-[340px] relative">
          <div className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)]">
            <button
              onClick={() => navigate('/pedidos')}
              className="p-2 rounded-lg hover:bg-[var(--color-border)] transition-colors"
              aria-label="Voltar"
            >
              <ArrowLeft className="w-5 h-5 text-[var(--color-text-primary)]" />
            </button>
            <h1 className="text-lg font-bold text-[var(--color-text-primary)]">Detalhes do Pedido</h1>
          </div>
          <div className="p-4">
            <div role="alert" className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              {error || 'Pedido não encontrado.'}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-24">
      <div className="mx-auto max-w-3xl w-full min-w-[340px] relative">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)]">
          <button
            onClick={() => navigate('/pedidos')}
            className="p-2 rounded-lg hover:bg-[var(--color-border)] transition-colors"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-5 h-5 text-[var(--color-text-primary)]" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-[var(--color-text-primary)]">Detalhes do Pedido</h1>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {formatarDataPedido(pedido.createdAt)}
            </p>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-4 space-y-6">
          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Status</span>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
              pedido.status === 'cancelado'
                ? 'bg-red-100 text-red-800'
                : pedido.status === 'entregue' || pedido.status === 'finalizado'
                ? 'bg-green-100 text-green-800'
                : pedido.status === 'aguardando'
                ? 'bg-gray-100 text-gray-800'
                : 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
            }`}>
              {formatarStatusPedido(pedido.status)}
            </span>
          </div>

          {pedido.status === 'cancelado' && pedido.motivoCancelamento && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              <span className="font-medium">Motivo do cancelamento:</span> {pedido.motivoCancelamento}
            </div>
          )}

          {/* Itens */}
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide mb-2">
              Itens
            </h2>
            <div className="bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border)] px-4">
              {pedido.itens.map((item, index) => (
                <OrderDetailItem
                  key={`${item.produtoId}-${index}`}
                  item={item}
                  imagemUrl={imagensItens[item.produtoId] || item.imagemUrl}
                />
              ))}
            </div>
          </div>

          {/* Resumo */}
          <div className="bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border)] p-4 space-y-2">
            <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide mb-2">
              Resumo
            </h2>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Subtotal</span>
              <span className="text-[var(--color-text-primary)]">{formatarPreco(pedido.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Taxa de entrega</span>
              <span className="text-[var(--color-text-primary)]">{formatarPreco(pedido.taxaEntrega)}</span>
            </div>
            <div className="border-t border-[var(--color-border)] pt-2 flex justify-between">
              <span className="font-semibold text-[var(--color-text-primary)]">Total</span>
              <span className="font-bold text-[var(--color-primary)]">{formatarPreco(pedido.total)}</span>
            </div>
          </div>

          {/* Informações */}
          <div className="bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border)] p-4 space-y-3">
            <h2 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide mb-2">
              Informações
            </h2>
            <div>
              <span className="text-xs text-[var(--color-text-secondary)]">Forma de pagamento</span>
              <p className="text-sm font-medium text-[var(--color-text-primary)] capitalize">
                {pedido.formaPagamento}
              </p>
            </div>
            {pedido.modalidade === 'delivery' && pedido.enderecoEntrega && (
              <div>
                <span className="text-xs text-[var(--color-text-secondary)]">Endereço de entrega</span>
                <p className="text-sm text-[var(--color-text-primary)]">
                  {[
                    pedido.enderecoEntrega.logradouro,
                    pedido.enderecoEntrega.numero,
                    pedido.enderecoEntrega.bairro,
                    pedido.enderecoEntrega.cidade,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>
                {pedido.enderecoEntrega.referencia && (
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                    Ref: {pedido.enderecoEntrega.referencia}
                  </p>
                )}
              </div>
            )}
            {pedido.observacoes && (
              <div>
                <span className="text-xs text-[var(--color-text-secondary)]">Observações</span>
                <p className="text-sm text-[var(--color-text-primary)]">{pedido.observacoes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Botão fixo */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-[var(--color-background)] border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-3xl w-full min-w-[340px]">
            {adicionado && (
              <div className="mb-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg text-center">
                Itens adicionados ao carrinho!
              </div>
            )}
            <button
              onClick={handleAdicionarAoCarrinho}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
