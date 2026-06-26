import { useState, useEffect } from 'react'
import { Pedido } from '../../types'
import { usuarioService } from '../../services/usuarioService'
import { NoWhatsAppModal } from '../orders/NoWhatsAppModal'

interface AdminPedidoCardProps {
  pedido: Pedido
  onExpandir: () => void
}

const statusLabels: Record<string, string> = {
  aguardando: 'Aguardando',
  em_preparo: 'Em preparo',
  saiu_para_entrega: 'Saiu para entrega',
  entregue: 'Entregue',
  finalizado: 'Finalizado',
  cancelado: 'Cancelado',
}

const statusColors: Record<string, string> = {
  aguardando: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
  em_preparo: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
  saiu_para_entrega: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
  entregue: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
  finalizado: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
  cancelado: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300',
}

export function AdminPedidoCard({ pedido, onExpandir }: AdminPedidoCardProps) {
  const [nomeCliente, setNomeCliente] = useState<string>('')
  const [contato, setContato] = useState<string>('')
  const [mostrarNoWhatsApp, setMostrarNoWhatsApp] = useState(false)

  useEffect(() => {
    if (pedido.nomeCliente) {
      setNomeCliente(pedido.nomeCliente)
    } else {
      usuarioService.buscarPerfil(pedido.usuarioId).then((perfil) => {
        if (perfil) setNomeCliente(perfil.nome)
      })
    }

    if (pedido.contato) {
      setContato(pedido.contato)
    } else {
      usuarioService.buscarPerfil(pedido.usuarioId).then((perfil) => {
        if (perfil) setContato(perfil.telefone)
      })
    }
  }, [pedido.usuarioId, pedido.nomeCliente, pedido.contato])

  const handleContatarCliente = () => {
    const digitos = contato.replace(/\D/g, '')
    if (digitos.length >= 11) {
      window.open(`https://wa.me/${digitos}`, '_blank')
    } else {
      setMostrarNoWhatsApp(true)
    }
  }

  const resumoItens = pedido.itens
    .map((item) => `${item.quantidade}x ${item.nome}`)
    .join(', ')

  return (
    <div className="bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-start gap-2">
          <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
            pedido.modalidade === 'delivery'
              ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
              : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
          }`}>
            {pedido.modalidade === 'delivery' ? 'Entrega' : 'Mesa'}
          </span>
          {pedido.modalidade === 'mesa' && pedido.mesaIdentificador && (
            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
              {pedido.mesaIdentificador}
            </span>
          )}
          <div>
            <h3 className="font-bold text-[var(--admin-text)]">
              Pedido #{pedido.numeroPedido || '-'}
            </h3>
            <p className="text-sm text-[var(--admin-text-secondary)]">
              {new Date(pedido.createdAt).toLocaleString('pt-BR')}
            </p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[pedido.status] || 'bg-[var(--admin-border)] text-[var(--admin-text)]'}`}>
          {statusLabels[pedido.status] || pedido.status}
        </span>
      </div>

      <div className="space-y-1 mb-3">
        <p className="text-sm text-[var(--admin-text)]">
          <span className="font-medium">Cliente:</span> {nomeCliente || '---'}
        </p>
        <p className="text-sm text-[var(--admin-text-secondary)] line-clamp-1">
          {resumoItens}
        </p>
        <p className="text-sm font-semibold text-[var(--admin-text)]">
          Total: R$ {pedido.total.toFixed(2).replace('.', ',')}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleContatarCliente}
          className="flex-4 px-1 rounded-lg text-sm font-medium text-green-700 hover:bg-green-200 transition-colors"
        >
          Contatar Cliente
        </button>
        <button
          onClick={onExpandir}
          aria-label="Expandir detalhes do pedido"
          className="flex-1 py-2 px-4 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
        >
          Expandir
        </button>
      </div>

      <NoWhatsAppModal
        aberto={mostrarNoWhatsApp}
        nomeCliente={nomeCliente}
        telefone={contato}
        onFechar={() => setMostrarNoWhatsApp(false)}
      />
    </div>
  )
}
