import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Pedido, StatusPedido } from '../../types'
import { pedidoService } from '../../services/pedidoService'
import { usuarioService } from '../../services/usuarioService'
import { gerarMensagemRecebimento, gerarMensagemContato, gerarMensagemEntrega, gerarMensagemRetirada, gerarMensagemMesaPronta, gerarUrlWhatsApp } from '../../utils/adminWhatsApp'
import { FreightEditor } from './FreightEditor'
import { CancelOrderModal } from './CancelOrderModal'

interface AdminPedidoModalProps {
  pedido: Pedido
  onClose: () => void
  onAtualizar: () => void
}

const statusLabels: Record<string, string> = {
  aguardando: 'Aguardando',
  em_preparo: 'Em preparo',
  saiu_para_entrega: 'Saiu para entrega',
  entregue: 'Entregue',
  finalizado: 'Finalizado',
  cancelado: 'Cancelado',
}

export function AdminPedidoModal({ pedido, onClose, onAtualizar }: AdminPedidoModalProps) {
  const [frete, setFrete] = useState('')
  const [mostrarFrete, setMostrarFrete] = useState(false)
  const [editandoFrete, setEditandoFrete] = useState(false)
  const [mostrarModalCancelamento, setMostrarModalCancelamento] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [nomeCliente, setNomeCliente] = useState('')

  useEffect(() => {
    usuarioService.buscarPerfil(pedido.usuarioId).then((perfil) => {
      if (perfil) setNomeCliente(perfil.nome)
    })
  }, [pedido.usuarioId])

  const handleReceber = async () => {
    setEnviando(true)
    try {
      if (pedido.modalidade === 'delivery') {
        const taxa = parseFloat(frete.replace(',', '.')) || 0
        await pedidoService.atualizarTaxaEntrega(pedido.id, taxa)
      }
      await pedidoService.atualizarStatus(pedido.id, 'em_preparo')
      onAtualizar()
      setMostrarFrete(false)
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
      setEditandoFrete(false)
      onAtualizar()
    } catch {
      alert('Erro ao editar frete. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleEnviarEntrega = async () => {
    setEnviando(true)
    try {
      const novoStatus: StatusPedido = pedido.modalidade === 'delivery' ? 'saiu_para_entrega' : 'finalizado'
      await pedidoService.atualizarStatus(pedido.id, novoStatus)
      onAtualizar()

      const perfil = await usuarioService.buscarPerfil(pedido.usuarioId)
      const nomeCliente = pedido.nomeCliente || perfil?.nome || 'Cliente'
      const contato = pedido.contato || perfil?.telefone

      if (contato) {
        const mensagem = pedido.modalidade === 'delivery'
          ? gerarMensagemEntrega(pedido, nomeCliente)
          : pedido.modalidade === 'mesa'
            ? gerarMensagemMesaPronta(pedido, nomeCliente)
            : gerarMensagemRetirada(pedido, nomeCliente)
        const url = gerarUrlWhatsApp(contato, mensagem)
        window.open(url, '_blank')
      }
    } catch {
      alert('Erro ao atualizar status. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleFinalizar = async () => {
    setEnviando(true)
    try {
      await pedidoService.atualizarStatus(pedido.id, 'entregue')
      onAtualizar()
    } catch {
      alert('Erro ao finalizar pedido. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  const handleCliente = async () => {
    const perfil = await usuarioService.buscarPerfil(pedido.usuarioId)
    const nomeCliente = pedido.nomeCliente || perfil?.nome || 'Cliente'
    const contato = pedido.contato || perfil?.telefone
    if (contato) {
      const mensagem = gerarMensagemRecebimento(pedido, nomeCliente)
      const url = gerarUrlWhatsApp(contato, mensagem)
      window.open(url, '_blank')
    }
  }

  const handleContato = async () => {
    const perfil = await usuarioService.buscarPerfil(pedido.usuarioId)
    const nomeCliente = pedido.nomeCliente || perfil?.nome || 'Cliente'
    const contato = pedido.contato || perfil?.telefone
    if (contato) {
      const mensagem = gerarMensagemContato(pedido, nomeCliente)
      const url = gerarUrlWhatsApp(contato, mensagem)
      window.open(url, '_blank')
    }
  }

  return (
    <>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--admin-border)]">
          <div>
            <h2 className="text-xl font-bold text-[var(--admin-text)]">
              Pedido #{pedido.numeroPedido || '-'}
            </h2>
            {nomeCliente && (
              <p className="text-sm font-medium text-[var(--admin-text)]">
                Cliente: {nomeCliente}
              </p>
            )}
            <p className="text-sm text-[var(--admin-text-secondary)]">
              {new Date(pedido.createdAt).toLocaleString('pt-BR')}
            </p>
          </div>
          <button onClick={onClose} aria-label="Fechar" className="p-2 rounded-lg hover:bg-[var(--admin-border)]">
            <X className="w-5 h-5 text-[var(--admin-text-secondary)]" />
          </button>
        </div>

        {/* Detalhes */}
        <div className="p-6 space-y-4">
          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[var(--admin-text-secondary)]">Status:</span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
              {statusLabels[pedido.status]}
            </span>
          </div>

          {/* Itens */}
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
                      R$ {item.precoTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  {item.itensFilhos && item.itensFilhos.length > 0 && (
                    <div className="ml-4 mt-1 space-y-0.5">
                      {item.itensFilhos.map((filho, fIdx) => (
                        <div key={fIdx} className="flex justify-between text-xs text-[var(--admin-text-secondary)]">
                          <span>
                            {filho.subcategoriaTitulo}: {filho.itemNome} x{filho.quantidade}
                          </span>
                          <span>
                            {filho.precoCobrado > 0
                              ? `R$ ${filho.precoCobrado.toFixed(2).replace('.', ',')}`
                              : 'Grátis'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Valores */}
          <div className="border-t border-[var(--admin-border)] pt-4 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--admin-text-secondary)]">Subtotal</span>
              <span className="text-[var(--admin-text)]">R$ {pedido.subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            {pedido.modalidade === 'delivery' && (
              <div className="flex justify-between text-sm">
                <span className="text-[var(--admin-text-secondary)]">Frete</span>
                <span className="text-[var(--admin-text)]">
                  {pedido.taxaEntrega > 0 ? `R$ ${pedido.taxaEntrega.toFixed(2).replace('.', ',')}` : 'Gratis'}
                </span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold">
              <span className="text-[var(--admin-text)]">Total</span>
              <span className="text-[var(--admin-primary)]">R$ {pedido.total.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>

          {/* Pagamento e Endereco */}
          <div className="border-t border-[var(--admin-border)] pt-4 space-y-2 text-sm">
            {pedido.modalidade === 'mesa' && pedido.mesaIdentificador && (
              <p className="text-[var(--admin-text)]">
                <span className="font-medium">Mesa:</span> {pedido.mesaIdentificador}
              </p>
            )}
            {pedido.modalidade === 'mesa' && pedido.nomeCliente && (
              <p className="text-[var(--admin-text)]">
                <span className="font-medium">Cliente:</span> {pedido.nomeCliente}
              </p>
            )}
            {pedido.modalidade === 'mesa' && pedido.contato && (
              <p className="text-[var(--admin-text)]">
                <span className="font-medium">Contato:</span> {pedido.contato}
              </p>
            )}
            <p className="text-[var(--admin-text)]">
              <span className="font-medium">Pagamento:</span>{' '}
              {pedido.formaPagamento.charAt(0).toUpperCase() + pedido.formaPagamento.slice(1)}
            </p>
            {pedido.modalidade === 'delivery' && pedido.enderecoEntrega && (
              <>
                <p className="text-[var(--admin-text)]">
                  <span className="font-medium">Endereco:</span>{' '}
                  {pedido.enderecoEntrega.logradouro}, {pedido.enderecoEntrega.numero}{' '}
                  {pedido.enderecoEntrega.bairro && `- ${pedido.enderecoEntrega.bairro}`}
                </p>
                {pedido.enderecoEntrega.referencia && (
                  <p className="text-[var(--admin-text-secondary)]">
                    <span className="font-medium">Ponto de referencia:</span>{' '}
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

          {/* Input de Frete */}
          {mostrarFrete && pedido.modalidade === 'delivery' && (
            <div className="border-t border-[var(--admin-border)] pt-4">
              <label className="block text-sm font-medium text-[var(--admin-text)] mb-2">
                Valor do frete (deixe em branco para gratis)
              </label>
              <input
                type="text"
                value={frete}
                onChange={(e) => setFrete(e.target.value)}
                placeholder="0,00"
                className="w-full px-3 py-2 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-primary)]"
              />
            </div>
          )}

          {/* Editor de Frete (em preparo) */}
          {editandoFrete && pedido.modalidade === 'delivery' && (
            <FreightEditor
              valorAtual={pedido.taxaEntrega}
              onSalvar={handleSalvarFrete}
              onCancelar={() => setEditandoFrete(false)}
            />
          )}

          {/* Acoes */}
          <div className="border-t border-[var(--admin-border)] pt-4 flex flex-wrap gap-2">
            {pedido.status === 'aguardando' && (
              <>
                {pedido.modalidade === 'delivery' ? (
                  !mostrarFrete ? (
                    <button
                      onClick={() => setMostrarFrete(true)}
                      disabled={enviando}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors disabled:opacity-60"
                    >
                      Receber pedido
                    </button>
                  ) : (
                    <button
                      onClick={handleReceber}
                      disabled={enviando}
                      className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors disabled:opacity-60"
                    >
                      Confirmar aceite
                    </button>
                  )
                ) : (
                  <button
                    onClick={handleReceber}
                    disabled={enviando}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors disabled:opacity-60"
                  >
                    Receber pedido
                  </button>
                )}
                <button
                  onClick={() => setMostrarModalCancelamento(true)}
                  disabled={enviando}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCliente}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
                >
                  Cliente
                </button>
              </>
            )}

            {pedido.status === 'em_preparo' && (
              <>
                {pedido.modalidade === 'delivery' && !editandoFrete && (
                  <button
                    onClick={() => setEditandoFrete(true)}
                    disabled={enviando}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-60"
                  >
                    Editar frete
                  </button>
                )}
                <button
                  onClick={handleEnviarEntrega}
                  disabled={enviando}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  {pedido.modalidade === 'delivery' ? 'Enviar para entrega' : pedido.modalidade === 'mesa' ? 'Finalizar' : 'Pronto para retirada'}
                </button>
                <button
                  onClick={() => setMostrarModalCancelamento(true)}
                  disabled={enviando}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCliente}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
                >
                  Cliente
                </button>
              </>
            )}

            {pedido.status === 'saiu_para_entrega' && (
              <>
                <button
                  onClick={handleFinalizar}
                  disabled={enviando}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors disabled:opacity-60"
                >
                  Finalizar entrega
                </button>
                <button
                  onClick={() => setMostrarModalCancelamento(true)}
                  disabled={enviando}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-60"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCliente}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-primary)] bg-[var(--admin-primary)]/10 hover:bg-[var(--admin-primary)]/20 transition-colors"
                >
                  Cliente
                </button>
              </>
            )}

            {pedido.status === 'entregue' && (
              <button
                onClick={handleContato}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
              >
                Entrar em contato
              </button>
            )}

            {pedido.status === 'finalizado' && (
              <button
                onClick={handleContato}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
              >
                Entrar em contato
              </button>
            )}

            {pedido.status === 'cancelado' && (
              <button
                onClick={handleContato}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
              >
                Entrar em contato
              </button>
            )}
          </div>
        </div>
      </div>
    </div>

      <CancelOrderModal
        aberto={mostrarModalCancelamento}
        onFechar={() => setMostrarModalCancelamento(false)}
        onConfirmar={handleCancelar}
      />
    </>
  )
}
