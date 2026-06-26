export type OrderDeliveryState =
  | 'frete_definido'
  | 'aguardando_confirmacao'
  | 'em_preparo'
  | 'em_entrega'
  | 'concluido'
  | 'cancelado'

export type OrderAction =
  | 'enviar_whatsapp'
  | 'editar_frete'
  | 'cancelar'
  | 'confirmar_pedido'
  | 'contatar_cliente'
  | 'enviar_entrega'
  | 'finalizar'

export const stateActions: Record<OrderDeliveryState, OrderAction[]> = {
  frete_definido: ['enviar_whatsapp', 'editar_frete', 'cancelar'],
  aguardando_confirmacao: ['confirmar_pedido', 'cancelar', 'enviar_whatsapp', 'editar_frete'],
  em_preparo: ['enviar_entrega', 'cancelar', 'contatar_cliente'],
  em_entrega: ['finalizar', 'cancelar'],
  concluido: [],
  cancelado: [],
}

export const transitionsRequiringReason: Array<{ from: OrderDeliveryState; action: OrderAction }> = [
  { from: 'frete_definido', action: 'cancelar' },
  { from: 'aguardando_confirmacao', action: 'cancelar' },
  { from: 'em_preparo', action: 'cancelar' },
  { from: 'em_entrega', action: 'cancelar' },
]

export const legacyStateMapping: Record<string, OrderDeliveryState> = {
  aguardando: 'frete_definido',
  em_preparo: 'em_preparo',
  saiu_para_entrega: 'em_entrega',
  entregue: 'concluido',
  finalizado: 'concluido',
  cancelado: 'cancelado',
}

export const orderStateLabels: Record<OrderDeliveryState, string> = {
  frete_definido: 'Frete a definir',
  aguardando_confirmacao: 'Aguardando Confirmação',
  em_preparo: 'Em Preparo',
  em_entrega: 'Em Entrega',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
}
