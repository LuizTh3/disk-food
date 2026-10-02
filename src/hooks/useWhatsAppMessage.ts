import { useCallback } from 'react'
import { OrderFormData, ItemPedido } from '../types'
import { CONFIG } from '../constants/config'
import { criarEnderecoEntrega, formatarLinhaEndereco } from '../utils/address'
import { formatarPreco } from '../utils/formatters'

interface UseWhatsAppMessageReturn {
  gerarMensagem: (formData: OrderFormData, itens: ItemPedido[], subtotal: number) => string
  gerarUrl: (formData: OrderFormData, itens: ItemPedido[], subtotal: number) => string
}

export function useWhatsAppMessage(): UseWhatsAppMessageReturn {
  const gerarMensagem = useCallback((formData: OrderFormData, itens: ItemPedido[], subtotal: number): string => {
    const linhas: string[] = []

    linhas.push(`🛒 Pedido ${CONFIG.storeName}`)
    linhas.push('')

    linhas.push('📦 Itens:')
    for (const item of itens) {
      linhas.push(`- ${item.quantidade}x ${item.nome} - ${formatarPreco(item.precoTotal)}`)
    }
    linhas.push('')

    linhas.push(`💰 Subtotal: ${formatarPreco(subtotal)}`)
    linhas.push('')

    if (formData.tipoPedido === 'mesa') {
      linhas.push('📍 Mesa')
      linhas.push(`Mesa: ${formData.mesaIdentificador}`)
      linhas.push('Forma de pagamento: A combinar (garçom)')
      linhas.push(`👤 Nome: ${formData.nome}`)
      linhas.push(`📞 Contato: ${formData.contato}`)
    } else {
      const endereco = criarEnderecoEntrega(
        formData.logradouro,
        formData.numero,
        formData.bairro,
        formData.pontoReferencia,
      )
      linhas.push('📍 Delivery')
      linhas.push(`Endereço: ${formatarLinhaEndereco(endereco)}`)
      if (endereco.referencia) {
        linhas.push(`Ponto de referência: ${endereco.referencia}`)
      }
      linhas.push('Frete: A combinar')
      linhas.push(`Contato: ${formData.contato}`)
      linhas.push('')

      if (formData.metodoPagamento) {
        const metodoFormatado = formData.metodoPagamento.charAt(0).toUpperCase() + formData.metodoPagamento.slice(1)
        linhas.push(`💳 Pagamento: ${metodoFormatado}`)
        if (formData.metodoPagamento === 'dinheiro') {
          if (formData.troco.trim()) {
            const valorTroco = parseFloat(formData.troco.replace(',', '.'))
            linhas.push(`Troco para: ${formatarPreco(valorTroco)}`)
          } else {
            linhas.push('Troco: Não precisa de troco')
          }
        }
        linhas.push('')
      }

      linhas.push(`👤 Nome: ${formData.nome}`)
      linhas.push(`📞 Contato: ${formData.contato}`)
    }

    if (formData.observacoes.trim()) {
      linhas.push(`📝 Obs: ${formData.observacoes.trim()}`)
    }

    return linhas.join('\n')
  }, [])

  const gerarUrl = useCallback((formData: OrderFormData, itens: ItemPedido[], subtotal: number): string => {
    const mensagem = gerarMensagem(formData, itens, subtotal)
    const mensagemCodificada = encodeURIComponent(mensagem)
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${mensagemCodificada}`
  }, [gerarMensagem])

  return {
    gerarMensagem,
    gerarUrl,
  }
}
