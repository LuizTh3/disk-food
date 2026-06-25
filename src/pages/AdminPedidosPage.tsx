import { useState, useMemo } from 'react'
import { ClipboardList } from 'lucide-react'
import { useAdminPedidos } from '../hooks/admin/useAdminPedidos'
import { AdminPedidoCard } from '../components/admin/AdminPedidoCard'
import { AdminPedidoModal } from '../components/admin/AdminPedidoModal'
import { StatusFilter } from '../components/admin/StatusFilter'
import { Pedido, StatusPedido } from '../types'

export default function AdminPedidosPage() {
  const { pedidos, pedidosAguardando, loading } = useAdminPedidos()
  const [pedidoSelecionado, setPedidoSelecionado] = useState<Pedido | null>(null)
  const [filtroStatus, setFiltroStatus] = useState<StatusPedido | 'todos'>('todos')

  const pedidosFiltrados = useMemo(() => {
    if (filtroStatus === 'todos') return pedidos
    return pedidos.filter((p) => p.status === filtroStatus)
  }, [pedidos, filtroStatus])

  const handleAtualizar = () => {
    setPedidoSelecionado(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ClipboardList className="w-6 h-6 text-[var(--admin-primary)]" />
          <h1 className="text-2xl font-bold text-[var(--admin-text)]">Pedidos</h1>
        </div>
        {pedidosAguardando.length > 0 && (
          <span className="px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800">
            {pedidosAguardando.length} aguardando
          </span>
        )}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <StatusFilter value={filtroStatus} onChange={setFiltroStatus} />

          {pedidosFiltrados.length === 0 ? (
            <div className="text-center py-12">
              <ClipboardList className="w-12 h-12 mx-auto text-[var(--admin-text-secondary)] mb-4" />
              <p className="text-[var(--admin-text-secondary)]">Nenhum pedido encontrado para este filtro.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pedidosFiltrados.map((pedido: Pedido) => (
            <AdminPedidoCard
              key={pedido.id}
              pedido={pedido}
              onExpandir={() => setPedidoSelecionado(pedido)}
            />
          ))}
        </div>
      )}
        </>
      )}

      {pedidoSelecionado && (
        <AdminPedidoModal
          pedido={pedidoSelecionado}
          onClose={() => setPedidoSelecionado(null)}
          onAtualizar={handleAtualizar}
        />
      )}
    </div>
  )
}
