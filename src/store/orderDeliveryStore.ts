import { create } from 'zustand'
import { OrderDeliveryState, OrderAction } from '../constants/orderStates'
import { pedidoService } from '../services/pedidoService'
import { mapearEstadoLegado } from '../utils/legacyStateMapper'

interface OrderDeliveryStateData {
  estado: OrderDeliveryState
  frete: number
  pedidoId: string | null
  loading: boolean
}

interface OrderDeliveryStore {
  pedidos: Record<string, OrderDeliveryStateData>
  setEstado: (pedidoId: string, estado: string, frete?: number) => void
  transicionar: (pedidoId: string, acao: OrderAction, motivo: string, frete?: number) => Promise<boolean>
  limpar: (pedidoId: string) => void
}

export const useOrderDeliveryStore = create<OrderDeliveryStore>((set, get) => ({
  pedidos: {},

  setEstado: (pedidoId, estado, frete = 0) => {
    const novoEstado = mapearEstadoLegado(estado)
    set((state) => ({
      pedidos: {
        ...state.pedidos,
        [pedidoId]: { estado: novoEstado, frete, pedidoId, loading: false },
      },
    }))
  },

  transicionar: async (pedidoId, acao, motivo, frete) => {
    set((state) => ({
      pedidos: {
        ...state.pedidos,
        [pedidoId]: { ...state.pedidos[pedidoId], loading: true },
      },
    }))

    try {
      const pedidoAtual = get().pedidos[pedidoId]
      if (!pedidoAtual) return false

      switch (acao) {
        case 'enviar_whatsapp':
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: {
                ...state.pedidos[pedidoId],
                estado: 'aguardando_confirmacao',
                loading: false,
              },
            },
          }))
          break

        case 'confirmar_pedido':
          await pedidoService.atualizarStatus(pedidoId, 'em_preparo', { motivoCancelamento: motivo })
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: { ...state.pedidos[pedidoId], estado: 'em_preparo', loading: false },
            },
          }))
          break

        case 'enviar_entrega':
          await pedidoService.atualizarStatus(pedidoId, 'saiu_para_entrega', { motivoCancelamento: motivo })
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: { ...state.pedidos[pedidoId], estado: 'em_entrega', loading: false },
            },
          }))
          break

        case 'finalizar':
          await pedidoService.atualizarStatus(pedidoId, 'entregue', { motivoCancelamento: motivo })
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: { ...state.pedidos[pedidoId], estado: 'concluido', loading: false },
            },
          }))
          break

        case 'cancelar':
          await pedidoService.atualizarStatus(pedidoId, 'cancelado', { motivoCancelamento: motivo })
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: { ...state.pedidos[pedidoId], estado: 'cancelado', loading: false },
            },
          }))
          break

        case 'editar_frete':
          if (frete !== undefined) {
            await pedidoService.atualizarTaxaEntrega(pedidoId, frete)
          }
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: { ...state.pedidos[pedidoId], frete: frete ?? pedidoAtual.frete, loading: false },
            },
          }))
          break

        default:
          set((state) => ({
            pedidos: {
              ...state.pedidos,
              [pedidoId]: { ...state.pedidos[pedidoId], loading: false },
            },
          }))
          break
      }

      return true
    } catch {
      set((state) => ({
        pedidos: {
          ...state.pedidos,
          [pedidoId]: { ...state.pedidos[pedidoId], loading: false },
        },
      }))
      return false
    }
  },

  limpar: (pedidoId) => {
    set((state) => {
      const { [pedidoId]: _, ...resto } = state.pedidos
      return { pedidos: resto }
    })
  },
}))
