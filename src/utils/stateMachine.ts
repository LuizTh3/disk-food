import { stateActions, transitionsRequiringReason, OrderDeliveryState, OrderAction } from '../constants/orderStates'

export function getAcoesDisponiveis(estado: OrderDeliveryState): OrderAction[] {
  return stateActions[estado] || []
}

export function transicaoExigeMotivo(estado: OrderDeliveryState, acao: OrderAction): boolean {
  return transitionsRequiringReason.some(
    (t) => t.from === estado && t.action === acao
  )
}

export function isEstadoValido(estado: string): estado is OrderDeliveryState {
  return Object.keys(stateActions).includes(estado)
}
