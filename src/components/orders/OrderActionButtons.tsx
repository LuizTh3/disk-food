import { useState } from 'react'
import { OrderDeliveryState, OrderAction } from '../../constants/orderStates'
import { getAcoesDisponiveis, transicaoExigeMotivo } from '../../utils/stateMachine'
import { ReasonModal } from '../admin/ReasonModal'
import { NoWhatsAppModal } from './NoWhatsAppModal'

interface OrderActionButtonsProps {
  pedidoId: string
  estado: OrderDeliveryState
  contatoCliente: string | null
  nomeCliente: string
  possuiWhatsApp: boolean
  onAction: (acao: OrderAction, motivo: string) => void
  onEditFrete: () => void
  onFinalizar: () => void
  loading?: boolean
}

const actionLabels: Record<OrderAction, string> = {
  enviar_whatsapp: 'WhatsApp',
  editar_frete: 'Editar Frete',
  cancelar: 'Cancelar',
  confirmar_pedido: 'Confirmar Pedido',
  contatar_cliente: 'Contatar Cliente',
  enviar_entrega: 'Enviar p/ Entrega',
  finalizar: 'Finalizar',
}

export function OrderActionButtons({
  pedidoId: _pedidoId,
  estado,
  contatoCliente,
  nomeCliente,
  possuiWhatsApp,
  onAction,
  onEditFrete,
  onFinalizar,
  loading,
}: OrderActionButtonsProps) {
  const [modalMotivo, setModalMotivo] = useState<OrderAction | null>(null)
  const [mostrarNoWhatsApp, setMostrarNoWhatsApp] = useState(false)

  const acoes = getAcoesDisponiveis(estado)

  const handleAcaoClick = (acao: OrderAction) => {
    if (acao === 'cancelar' || transicaoExigeMotivo(estado, acao)) {
      setModalMotivo(acao)
      return
    }

    if (acao === 'enviar_whatsapp' || acao === 'contatar_cliente') {
      if (!possuiWhatsApp) {
        setMostrarNoWhatsApp(true)
        return
      }
      if (contatoCliente) {
        onAction(acao, '')
      }
      return
    }

    if (acao === 'editar_frete') {
      onEditFrete()
      return
    }

    if (acao === 'finalizar') {
      onFinalizar()
      return
    }

    onAction(acao, '')
  }

  const handleConfirmarMotivo = (motivo: string) => {
    if (modalMotivo) {
      onAction(modalMotivo, motivo)
      setModalMotivo(null)
    }
  }

  const acaoTitulo = (acao: OrderAction): string => {
    if (acao === 'cancelar') return 'Cancelar Pedido'
    if (acao === 'confirmar_pedido') return 'Confirmar Pedido'
    if (acao === 'enviar_entrega') return 'Enviar para Entrega'
    if (acao === 'finalizar') return 'Finalizar Pedido'
    return actionLabels[acao]
  }

  const acaoDescricao = (acao: OrderAction): string => {
    if (acao === 'cancelar') return 'Tem certeza que deseja cancelar este pedido? Informe o motivo.'
    return `Informe o motivo para ${actionLabels[acao].toLowerCase()}.`
  }

  const getButtonClass = (acao: OrderAction): string => {
    if (acao === 'cancelar') {
      return 'px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60'
    }
    if (acao === 'enviar_whatsapp' || acao === 'contatar_cliente') {
      return 'px-4 py-2 rounded-lg text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200 transition-colors disabled:opacity-60'
    }
    return 'px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-60'
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {acoes.map((acao) => (
          <button
            key={acao}
            onClick={() => handleAcaoClick(acao)}
            disabled={loading}
            className={getButtonClass(acao)}
            aria-label={actionLabels[acao]}
          >
            {loading ? '...' : actionLabels[acao]}
          </button>
        ))}
      </div>

      <ReasonModal
        aberto={modalMotivo !== null}
        titulo={modalMotivo ? acaoTitulo(modalMotivo) : ''}
        descricao={modalMotivo ? acaoDescricao(modalMotivo) : ''}
        placeholder="Informe o motivo..."
        onFechar={() => setModalMotivo(null)}
        onConfirmar={handleConfirmarMotivo}
        rotulo={modalMotivo === 'cancelar' ? 'Motivo do cancelamento' : 'Motivo'}
      />

      <NoWhatsAppModal
        aberto={mostrarNoWhatsApp}
        nomeCliente={nomeCliente}
        telefone={contatoCliente || ''}
        onFechar={() => setMostrarNoWhatsApp(false)}
      />
    </>
  )
}
