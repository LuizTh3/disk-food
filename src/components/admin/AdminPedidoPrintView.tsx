import { Pedido } from '../../types'
import {
  formatarDataPedido,
  formatarEnderecoEntrega,
  formatarFormaPagamento,
  formatarModalidade,
  formatarNomeItem,
  agruparItensFilhosPorSubcategoria,
  formatarPreco,
  formatarStatusPedido,
} from '../../utils/printOrder'
import { formatarFretePedido } from '../../utils/frete'

interface AdminPedidoPrintViewProps {
  pedido: Pedido
  nomeCliente: string
  contato: string
}

/**
 * Componente de visualização otimizada para impressão térmica de 80mm.
 * Renderiza todas as informações do pedido de forma legível.
 */
export function AdminPedidoPrintView({ pedido, nomeCliente, contato }: AdminPedidoPrintViewProps) {
  const ehDelivery = pedido.modalidade === 'delivery'

  return (
    <div className="thermal-print-view" data-testid="admin-pedido-print-view">
      <div className="thermal-header">
        <div className="thermal-order-number">Pedido #{pedido.numeroPedido || '-'}</div>
        <div>{formatarModalidade(pedido.modalidade)}</div>
        <div>{formatarDataPedido(new Date(pedido.createdAt))}</div>
      </div>

      <div className="thermal-section">
        <div>
          <span className="thermal-label">Status:</span> {formatarStatusPedido(pedido.status)}
        </div>
      </div>

      <div className="thermal-section">
        <div className="thermal-label">Cliente:</div>
        <div>{nomeCliente || 'Não informado'}</div>
        {contato && <div>{contato}</div>}
      </div>

      {ehDelivery && pedido.enderecoEntrega && (
        <div className="thermal-section">
          <div className="thermal-label">Endereço:</div>
          <div>{formatarEnderecoEntrega(pedido.enderecoEntrega)}</div>
          {pedido.enderecoEntrega.referencia && (
            <div>Ref: {pedido.enderecoEntrega.referencia}</div>
          )}
        </div>
      )}

      {!ehDelivery && pedido.mesaIdentificador && (
        <div className="thermal-section">
          <div className="thermal-label">Mesa</div>
          <div>{pedido.mesaIdentificador}</div>
        </div>
      )}

      <div className="thermal-section">
        <div className="thermal-label">Itens</div>
        <div className="thermal-items">
          {pedido.itens.length === 0 && (
            <div className="thermal-empty">Nenhum item</div>
          )}

          {pedido.itens.map((item, indice) => {
            const gruposItensFilhos = agruparItensFilhosPorSubcategoria(item)

            return (
              <div key={indice} className="thermal-item">
                <div className="flex justify-between">
                  <span className="thermal-item-name">
                    {item.quantidade}x {formatarNomeItem(item)}
                  </span>
                  <span>{formatarPreco(item.precoTotal)}</span>
                </div>

                {gruposItensFilhos.length > 0 && (
                  <div className="thermal-item-children">
                    {gruposItensFilhos.map((grupo) => (
                      <div key={grupo.subcategoriaTitulo} className="thermal-child-group">
                        <div className="thermal-child-group-title">
                          {grupo.subcategoriaTitulo}:
                        </div>
                        {grupo.itens.map((filho, filhoIndice) => (
                          <div key={`${filho.itemId}-${filhoIndice}`} className="thermal-child-item">
                            {filho.quantidade}x {filho.itemNome}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="thermal-section">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatarPreco(pedido.subtotal)}</span>
        </div>

        {ehDelivery && (
          <div className="flex justify-between">
            <span>Frete</span>
            <span>{formatarFretePedido(pedido)}</span>
          </div>
        )}

        {pedido.troco && (
          <div className="flex justify-between">
            <span>Troco para</span>
            <span>{pedido.troco}</span>
          </div>
        )}

        {pedido.cupom && (
          <div className="flex justify-between">
            <span>Cupom</span>
            <span>{pedido.cupom}</span>
          </div>
        )}

        {pedido.desconto && pedido.desconto > 0 && (
          <div className="flex justify-between">
            <span>Desconto</span>
            <span>-{formatarPreco(pedido.desconto)}</span>
          </div>
        )}

        <div className="thermal-total">
          Total: {formatarPreco(pedido.total)}
        </div>
      </div>

      <div className="thermal-section">
        <div>
          <span className="thermal-label">Pagamento:</span>{' '}
          {formatarFormaPagamento(pedido.formaPagamento)}
        </div>
      </div>

      {pedido.observacoes && (
        <div className="thermal-section">
          <div className="thermal-label">Observações</div>
          <div>{pedido.observacoes}</div>
        </div>
      )}

      {pedido.motivoCancelamento && (
        <div className="thermal-section">
          <div className="thermal-label">Motivo do cancelamento</div>
          <div>{pedido.motivoCancelamento}</div>
        </div>
      )}
    </div>
  )
}
