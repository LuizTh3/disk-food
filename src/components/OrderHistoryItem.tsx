import { useNavigate } from 'react-router-dom'
import { Pedido } from '../types'
import { formatarDataPedido, formatarPreco, formatarStatusPedido } from '../utils/formatters'
import { freteEstaDefinido } from '../utils/frete'

interface OrderHistoryItemProps {
  pedido: Pedido
  destacado?: boolean
}

const statusColors: Record<string, string> = {
  aguardando: 'bg-gray-100 text-gray-800',
  em_preparo: 'bg-yellow-100 text-yellow-800',
  saiu_para_entrega: 'bg-orange-100 text-orange-800',
  entregue: 'bg-green-100 text-green-800',
  finalizado: 'bg-green-100 text-green-800',
  cancelado: 'bg-red-100 text-red-800',
}

export function OrderHistoryItem({ pedido, destacado = false }: OrderHistoryItemProps) {
  const navigate = useNavigate()

  const totalItens = pedido.itens.reduce((acc, item) => acc + item.quantidade, 0)
  const totalPedido = pedido.modalidade === 'delivery' && !freteEstaDefinido(pedido)
    ? `${formatarPreco(pedido.subtotal)} + frete a definir`
    : formatarPreco(pedido.total)

  return (
    <div
      className={`border border-[var(--color-border)] rounded-xl p-4 transition-all hover:shadow-md ${
        destacado ? 'bg-[var(--color-primary)]/5 border-[var(--color-primary)]/30' : 'bg-[var(--color-card-bg)]'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-[var(--color-text-secondary)]">
          {formatarDataPedido(pedido.createdAt)}
        </span>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            statusColors[pedido.status] || 'bg-gray-100 text-gray-800'
          }`}
        >
          {formatarStatusPedido(pedido.status)}
        </span>
      </div>

      <p className="text-sm text-[var(--color-text-primary)] mb-1">
        {totalItens} {totalItens === 1 ? 'item' : 'itens'} - {totalPedido}
      </p>

      {pedido.modalidade === 'mesa' && pedido.mesaIdentificador && (
        <p className="text-xs text-[var(--color-text-secondary)] mb-1">
          Mesa: {pedido.mesaIdentificador}
        </p>
      )}

      {pedido.status === 'aguardando' && (
        <p className="text-xs text-[var(--color-text-secondary)] mb-2">
          Aguardando confirmacao do estabelecimento
        </p>
      )}

      <div className="flex gap-2 mt-1">
        <button
          onClick={() => navigate(`/pedidos/${pedido.id}`)}
          className="flex-1 py-2 px-3 rounded-lg text-sm font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-colors"
        >
          Ver detalhes
        </button>
      </div>
    </div>
  )
}
