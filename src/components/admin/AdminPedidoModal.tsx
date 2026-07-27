import { useState, useEffect } from 'react'
import { X, Printer } from 'lucide-react'
import { Pedido } from '../../types'
import { pedidoService } from '../../services/pedidoService'
import { usuarioService } from '../../services/usuarioService'
import {
  gerarMensagemRecebimento,
  gerarMensagemContato,
  gerarMensagemEntrega,
  gerarUrlWhatsApp,
} from '../../utils/adminWhatsApp'
import { useOrderDeliveryStore } from '../../store/orderDeliveryStore'
import { OrderActionButtons } from '../orders/OrderActionButtons'
import { DefineFreteModal } from '../orders/DefineFreteModal'
import { CancelOrderModal } from './CancelOrderModal'
import { ConfirmDialog } from './ConfirmDialog'
import { FreightEditor } from './FreightEditor'
import { AdminPedidoPrintView } from './AdminPedidoPrintView'
import { freteEstaDefinido } from '../../utils/frete'
import { OrderAction } from '../../constants/orderStates'

interface AdminPedidoModalProps {
  pedido: Pedido
  onClose: () => void
  onAtualizar: () => void
}

const statusLabels: Record<string, string> = {
  aguardando: 'Aguardando',
  frete_definido: 'Frete a definir',
  aguardando_confirmacao: 'Aguardando Confirmação',
  em_preparo: 'Em preparo',
  saiu_para_entrega: 'Saiu para entrega',
  em_entrega: 'Em Entrega',
  entregue: 'Entregue',
  finalizado: 'Finalizado',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
}

export function AdminPedidoModal({ pedido, onClose, onAtualizar }: AdminPedidoModalProps) {
  const [mostrarDefinirFrete, setMostrarDefinirFrete] = useState(false)
  const [editandoFrete, setEditandoFrete] = useState(false)
  const [mostrarModalCancelamento, setMostrarModalCancelamento] = useState(false)
  const [mostrarConfirmarFinalizar, setMostrarConfirmarFinalizar] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [nomeCliente, setNomeCliente] = useState('')
  const [contato, setContato] = useState('')
  const [freteDefinidoNestaSessao, setFreteDefinidoNestaSessao] = useState(false)
  const [valorFreteNestaSessao, setValorFreteNestaSessao] = useState<number | null>(null)

  const deliveryState = useOrderDeliveryStore((state) => state.pedidos[pedido.id]?.estado || 'frete_definido')

  useEffect(() => {
    usuarioService.buscarPerfil(pedido.usuarioId).then((perfil) => {
      if (perfil) {
        setNomeCliente(perfil.nome)
        setContato(perfil.telefone)
      }
    })
  }, [pedido.usuarioId])

  useEffect(() => {
    if (pedido.modalidade === 'delivery') {
      const store = useOrderDeliveryStore.getState()
      if (!store.pedidos[pedido.id]) {
        store.setEstado(pedido.id, pedido.status, pedido.taxaEntrega)
      }
    }
  }, [pedido.id, pedido.status, pedido.taxaEntrega, pedido.modalidade])

  const handleReceberMesa = async () => {
    setEnviando(true)
    try {
      await pedidoService.atualizarStatus(pedido.id, 'em_preparo')
      onAtualizar()
    } catch {
      alert('Erro ao aceitar pedido. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleCancelar = async (motivo: string) => {
    setEnviando(true)
    try {
      await pedidoService.atualizarStatus(pedido.id, 'cancelado', {
        motivoCancelamento: motivo,
      })
      setMostrarModalCancelamento(false)
      onAtualizar()
    } catch {
      alert('Erro ao cancelar pedido. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleSalvarFrete = async (novoValor: number) => {
    setEnviando(true)
    try {
      await pedidoService.atualizarTaxaEntrega(pedido.id, novoValor)
      useOrderDeliveryStore.getState().setEstado(pedido.id, deliveryState, novoValor)
      setFreteDefinidoNestaSessao(true)
      setValorFreteNestaSessao(novoValor)
      setEditandoFrete(false)
      onAtualizar()
    } catch {
      alert('Erro ao editar frete. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleEnviarEntregaMesa = async () => {
    setEnviando(true)
    try {
      await pedidoService.atualizarStatus(pedido.id, 'finalizado')
      onAtualizar()

    } catch {
      alert('Erro ao atualizar status. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleFinalizar = () => {
    setMostrarConfirmarFinalizar(true)
  }

  const handleConfirmarFinalizar = async () => {
    setMostrarConfirmarFinalizar(false)
    setEnviando(true)
    try {
      await useOrderDeliveryStore.getState().transicionar(pedido.id, 'finalizar', '')
      onAtualizar()
    } catch {
      alert('Erro ao finalizar pedido.')
    } finally {
      setEnviando(false)
    }
  }

  const handleDeliveryAction = async (acao: OrderAction, motivo: string) => {
    switch (acao) {
      case 'enviar_whatsapp': {
        if (contato) {
          const mensagem = gerarMensagemRecebimento(pedidoComFreteAtualizado, nomeCliente)
          const url = gerarUrlWhatsApp(contato, mensagem)
          window.open(url, '_blank')
          useOrderDeliveryStore.getState().transicionar(pedido.id, 'enviar_whatsapp', motivo)
        }
        break
      }
      case 'contatar_cliente': {
        if (contato) {
          const mensagem = gerarMensagemContato(pedidoComFreteAtualizado, nomeCliente)
          const url = gerarUrlWhatsApp(contato, mensagem)
          window.open(url, '_blank')
        }
        break
      }
      case 'editar_frete':
        setEditandoFrete(true)
        break
      case 'enviar_entrega': {
        setEnviando(true)
        try {
          await pedidoService.atualizarStatus(pedido.id, 'saiu_para_entrega', { motivoCancelamento: motivo })
          await useOrderDeliveryStore.getState().transicionar(pedido.id, 'enviar_entrega', motivo)
          onAtualizar()
          if (contato) {
            const mensagem = gerarMensagemEntrega(pedidoComFreteAtualizado, nomeCliente)
            const url = gerarUrlWhatsApp(contato, mensagem)
            window.open(url, '_blank')
          }
        } catch {
          alert('Erro ao enviar para entrega.')
        } finally {
          setEnviando(false)
        }
        break
      }
      default: {
        setEnviando(true)
        try {
          await useOrderDeliveryStore.getState().transicionar(pedido.id, acao, motivo)
          onAtualizar()
        } catch {
          alert('Erro ao processar ação.')
        } finally {
          setEnviando(false)
        }
        break
      }
    }
  }

  const handleConfirmarFreteDelivery = async (valor: number) => {
    setEnviando(true)
    try {
      await pedidoService.atualizarTaxaEntrega(pedido.id, valor)
      useOrderDeliveryStore.getState().setEstado(pedido.id, 'frete_definido', valor)
      setMostrarDefinirFrete(false)
      setFreteDefinidoNestaSessao(true)
      setValorFreteNestaSessao(valor)
      onAtualizar()
    } catch {
      alert('Erro ao definir frete.')
    } finally {
      setEnviando(false)
    }
  }

  const possuiWhatsApp = contato ? /^\d+$/.test(contato.replace(/\D/g, '')) && contato.replace(/\D/g, '').length >= 11 : false

  const ehDelivery = pedido.modalidade === 'delivery'
  const freteDefinido = freteDefinidoNestaSessao || freteEstaDefinido(pedido)
  const valorFrete = valorFreteNestaSessao ?? pedido.taxaEntrega
  const textoFrete = !freteDefinido
    ? 'A definir'
    : valorFrete > 0
    ? `R$ ${valorFrete.toFixed(2).replace('.', ',')}`
    : 'Grátis'
  const pedidoComFreteAtualizado: Pedido = {
    ...pedido,
    taxaEntrega: valorFrete,
    freteDefinido,
    total: pedido.subtotal + valorFrete,
  }

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

        <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between p-6 border-b border-[var(--admin-border)]">
            <div>
              <h2 className="text-xl font-bold text-[var(--admin-text)]">
                Pedido #{pedido.numeroPedido || '-'}
              </h2>
              <h3 className="text-lg font-semibold" style={{ color: pedido.modalidade === 'delivery' ? '#f97316' : '#10b981' }}>
                {pedido.modalidade === 'delivery' ? 'Delivery' : 'Mesa'}
              </h3>
              {nomeCliente && (
                <p className="text-sm font-medium text-[var(--admin-text)]">
                  Cliente: {nomeCliente}
                </p>
              )}
              {contato && (
                <p className="text-sm font-medium text-[var(--admin-text)]">
                  Contato: {contato}
                </p>
              )}
              <p className="text-sm text-[var(--admin-text-secondary)]">
                {new Date(pedido.createdAt).toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => window.print()}
                aria-label="Imprimir pedido"
                className="p-2 rounded-lg hover:bg-[var(--admin-border)]"
                title="Imprimir pedido"
              >
                <Printer className="w-5 h-5 text-[var(--admin-text-secondary)]" />
              </button>
              <button onClick={onClose} aria-label="Fechar" className="p-2 rounded-lg hover:bg-[var(--admin-border)]">
                <X className="w-5 h-5 text-[var(--admin-text-secondary)]" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[var(--admin-text-secondary)]">Status:</span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                deliveryState === 'cancelado'
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                  : deliveryState === 'concluido'
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                  : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
              }`}>
                {statusLabels[deliveryState] || statusLabels[pedido.status]}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--admin-text)] mb-2">Itens</h3>
              <div className="space-y-2">
                {pedido.itens.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--admin-text)]">
                        {item.quantidade}x {item.nome}{item.nomeVariacao ? ` - ${item.nomeVariacao}` : ''}
                      </span>
                      <span className="text-[var(--admin-text-secondary)]">
                        R$ {(item.precoBase ?? item.precoUnitario).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                    {item.itensFilhos && item.itensFilhos.length > 0 && (
                      <div className="ml-4 mt-1 space-y-0.5">
                        {item.itensFilhos.map((filho, fIdx) => (
                          <div key={fIdx} className="flex justify-between text-xs text-[var(--admin-text-secondary)]">
                            <span>
                              {filho.quantidade}x {filho.subcategoriaTitulo}: {filho.itemNome}
                            </span>
                            <span>
                              {filho.precoCobrado > 0
                                ? `R$ ${(filho.precoCobrado * filho.quantidade).toFixed(2).replace('.', ',')}`
                                : ''}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--admin-border)] pt-4 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--admin-text-secondary)]">Subtotal</span>
                <span className="text-[var(--admin-text)]">R$ {pedido.subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              {ehDelivery && (
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--admin-text-secondary)]">Frete</span>
                  <span className="text-[var(--admin-text)]">{textoFrete}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold">
                <span className="text-[var(--admin-text)]">Total</span>
                <span className="text-[var(--admin-primary)]">R$ {pedido.total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            <div className="border-t border-[var(--admin-border)] pt-4 space-y-2 text-sm">
              {pedido.modalidade === 'mesa' && pedido.mesaIdentificador && (
                <p className="text-[var(--admin-text)]">
                  <span className="font-medium">Mesa:</span> {pedido.mesaIdentificador}
                </p>
              )}
              <p className="text-[var(--admin-text)]">
                <span className="font-medium">Pagamento:</span>{' '}
                {pedido.formaPagamento.charAt(0).toUpperCase() + pedido.formaPagamento.slice(1)}
              </p>
              {ehDelivery && pedido.enderecoEntrega && (
                <>
                  <p className="text-[var(--admin-text)]">
                    <span className="font-medium">Endereço:</span>{' '}
                    {pedido.enderecoEntrega.logradouro}, {pedido.enderecoEntrega.numero}{' '}
                    {pedido.enderecoEntrega.bairro && `- ${pedido.enderecoEntrega.bairro}`}
                  </p>
                  {pedido.enderecoEntrega.referencia && (
                    <p className="text-[var(--admin-text-secondary)]">
                      <span className="font-medium">Ponto de referência:</span>{' '}
                      {pedido.enderecoEntrega.referencia}
                    </p>
                  )}
                </>
              )}
              {pedido.observacoes && (
                <p className="text-[var(--admin-text-secondary)]">
                  <span className="font-medium">Obs:</span> {pedido.observacoes}
                </p>
              )}
              {pedido.motivoCancelamento && (
                <p className="text-red-400">
                  <span className="font-medium">Motivo do cancelamento:</span> {pedido.motivoCancelamento}
                </p>
              )}
            </div>

            {ehDelivery && pedido.status === 'aguardando' && !freteDefinido && !mostrarDefinirFrete && !editandoFrete && (
              <div className="border-t border-[var(--admin-border)] pt-4">
                <button
                  onClick={() => setMostrarDefinirFrete(true)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
                >
                  Definir frete
                </button>
              </div>
            )}

            {editandoFrete && ehDelivery && (
              <FreightEditor
                valorAtual={valorFrete}
                freteDefinido={freteDefinido}
                onSalvar={handleSalvarFrete}
                onCancelar={() => setEditandoFrete(false)}
              />
            )}

            {ehDelivery && (
              <div className="border-t border-[var(--admin-border)] pt-4">
                <OrderActionButtons
                  pedidoId={pedido.id}
                  estado={deliveryState}
                  contatoCliente={contato || null}
                  nomeCliente={nomeCliente}
                  possuiWhatsApp={possuiWhatsApp}
                  onAction={handleDeliveryAction}
                  onEditFrete={() => setEditandoFrete(true)}
                  onFinalizar={handleFinalizar}
                  loading={enviando}
                />
              </div>
            )}

            {!ehDelivery && (
              <div className="border-t border-[var(--admin-border)] pt-4 flex flex-wrap gap-2">
                {pedido.status === 'aguardando' && (
                  <>
                    <button
                      onClick={handleReceberMesa}
                      disabled={enviando}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors disabled:opacity-60"
                    >
                      Receber pedido
                    </button>
                    <button
                      onClick={() => setMostrarModalCancelamento(true)}
                      disabled={enviando}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => {
                        if (contato) {
                          const mensagem = gerarMensagemRecebimento(pedidoComFreteAtualizado, nomeCliente)
                          const url = gerarUrlWhatsApp(contato, mensagem)
                          window.open(url, '_blank')
                        }
                      }}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
                    >
                      Cliente
                    </button>
                  </>
                )}

                {pedido.status === 'em_preparo' && (
                  <>
                    <button
                      onClick={handleEnviarEntregaMesa}
                      disabled={enviando}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-60"
                    >
                      Finalizar
                    </button>
                    <button
                      onClick={() => setMostrarModalCancelamento(true)}
                      disabled={enviando}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => {
                        if (contato) {
                          const mensagem = gerarMensagemContato(pedidoComFreteAtualizado, nomeCliente)
                          const url = gerarUrlWhatsApp(contato, mensagem)
                          window.open(url, '_blank')
                        }
                      }}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
                    >
                      Contato
                    </button>
                  </>
                )}

                {pedido.status === 'finalizado' && (
                  <button
                    onClick={() => {
                      if (contato) {
                        const mensagem = gerarMensagemContato(pedidoComFreteAtualizado, nomeCliente)
                        const url = gerarUrlWhatsApp(contato, mensagem)
                        window.open(url, '_blank')
                      }
                    }}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
                  >
                    Entrar em contato
                  </button>
                )}

                {pedido.status === 'cancelado' && (
                  <button
                    onClick={() => {
                      if (contato) {
                        const mensagem = gerarMensagemContato(pedidoComFreteAtualizado, nomeCliente)
                        const url = gerarUrlWhatsApp(contato, mensagem)
                        window.open(url, '_blank')
                      }
                    }}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
                  >
                    Entrar em contato
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <DefineFreteModal
        aberto={mostrarDefinirFrete}
        onFechar={() => setMostrarDefinirFrete(false)}
        onConfirmar={handleConfirmarFreteDelivery}
      />

      <CancelOrderModal
        aberto={mostrarModalCancelamento}
        onFechar={() => setMostrarModalCancelamento(false)}
        onConfirmar={handleCancelar}
      />

      <ConfirmDialog
        aberto={mostrarConfirmarFinalizar}
        titulo="Finalizar Pedido"
        descricao="Deseja finalizar este pedido?"
        onConfirmar={handleConfirmarFinalizar}
        onCancelar={() => setMostrarConfirmarFinalizar(false)}
        rotuloConfirmar="Sim"
        rotuloCancelar="Não"
      />

      <AdminPedidoPrintView
        pedido={pedidoComFreteAtualizado}
        nomeCliente={nomeCliente}
        contato={contato}
      />
    </>
  )
}
