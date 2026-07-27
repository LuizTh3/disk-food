import { Pedido } from '../types'
import { formatarPreco } from './formatters'

export const freteEstaDefinido = (pedido: Pedido): boolean => {
  if (pedido.modalidade !== 'delivery') return true
  if (pedido.freteDefinido !== undefined) return pedido.freteDefinido
  if (pedido.taxaEntrega > 0) return true
  return pedido.status !== 'aguardando'
}

export const formatarFretePedido = (pedido: Pedido): string => {
  if (pedido.modalidade !== 'delivery') return ''
  if (!freteEstaDefinido(pedido)) return 'A definir'
  if (pedido.taxaEntrega === 0) return 'Grátis'
  return formatarPreco(pedido.taxaEntrega)
}

export const obterResumoTotalCliente = (pedido: Pedido): { rotulo: string; valor: string } => {
  if (pedido.modalidade === 'delivery' && !freteEstaDefinido(pedido)) {
    return {
      rotulo: 'Total parcial',
      valor: formatarPreco(pedido.subtotal),
    }
  }

  return {
    rotulo: 'Total',
    valor: formatarPreco(pedido.total),
  }
}
