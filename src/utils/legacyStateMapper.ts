import { legacyStateMapping, OrderDeliveryState } from '../constants/orderStates'

export function mapearEstadoLegado(estadoAntigo: string): OrderDeliveryState {
  return legacyStateMapping[estadoAntigo] || 'frete_definido'
}

export function migrarPedido(estadoAntigo: string): OrderDeliveryState {
  return mapearEstadoLegado(estadoAntigo)
}
