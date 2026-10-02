import { ItemPedido, OrderFormData } from '../types'
import { criarEnderecoEntrega, formatarLinhaEndereco } from '../utils/address'
import { formatarPreco } from '../utils/formatters'

interface CheckoutSummaryProps {
  formData: OrderFormData
  itens: ItemPedido[]
  subtotal: number
}

const pagamentoLabels: Record<string, string> = {
  pix: 'Pix',
  dinheiro: 'Dinheiro',
  credito: 'Cartão de Crédito',
  debito: 'Cartão de Débito',
}

export function CheckoutSummary({ formData, itens, subtotal }: CheckoutSummaryProps) {
  const endereco = formData.tipoPedido === 'delivery'
    ? criarEnderecoEntrega(
        formData.logradouro,
        formData.numero,
        formData.bairro,
        formData.pontoReferencia,
      )
    : null

  return (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
        Resumo do Pedido
      </h3>

      <div className="space-y-3">
        {itens.map((item) => (
          <div key={item.itemId} className="flex justify-between gap-3 text-sm">
            <span className="text-[var(--color-text-primary)]">
              {item.quantidade}x {item.nome}
            </span>
            <span className="font-medium text-[var(--color-text-primary)]">
              {formatarPreco(item.precoTotal)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--color-border)] pt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--color-text-secondary)]">Subtotal</span>
          <span className="font-semibold text-[var(--color-text-primary)]">{formatarPreco(subtotal)}</span>
        </div>

        <div>
          <span className="text-[var(--color-text-secondary)]">Tipo de pedido</span>
          <p className="font-medium text-[var(--color-text-primary)]">
            {formData.tipoPedido === 'delivery' ? 'Delivery' : 'Mesa'}
          </p>
        </div>

        {endereco && (
          <div>
            <span className="text-[var(--color-text-secondary)]">Endereço</span>
            <p className="font-medium text-[var(--color-text-primary)]">
              {formatarLinhaEndereco(endereco)}
            </p>
            <p className="text-[var(--color-text-secondary)]">
              Ponto de referência: {endereco.referencia || ''}
            </p>
          </div>
        )}

        <div>
          <span className="text-[var(--color-text-secondary)]">Cliente</span>
          <p className="font-medium text-[var(--color-text-primary)]">{formData.nome}</p>
          <p className="text-[var(--color-text-secondary)]">{formData.contato}</p>
        </div>

        {formData.metodoPagamento && (
          <div>
            <span className="text-[var(--color-text-secondary)]">Forma de pagamento</span>
            <p className="font-medium text-[var(--color-text-primary)]">
              {pagamentoLabels[formData.metodoPagamento] || formData.metodoPagamento}
            </p>
          </div>
        )}

        {formData.observacoes && (
          <div>
            <span className="text-[var(--color-text-secondary)]">Observações</span>
            <p className="text-[var(--color-text-primary)]">{formData.observacoes}</p>
          </div>
        )}
      </div>
    </div>
  )
}
