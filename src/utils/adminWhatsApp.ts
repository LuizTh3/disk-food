/**
 * Utilitários de geração de mensagens WhatsApp para o painel admin.
 *
 * Todas as mensagens são textuais, formais e sem emojis.
 */

import { Pedido, MetodoPagamento } from '../types'

function getSaudacao(): string {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

function formatarTelefoneWhatsApp(telefone: string): string {
  const digitos = telefone.replace(/\D/g, '')
  return digitos
}

function formatarItens(pedido: Pedido): string {
  return pedido.itens
    .map((item) => `- ${item.quantidade}x ${item.nome}`)
    .join('\n')
}

function formatarPagamento(metodo: MetodoPagamento): string {
  const map: Record<MetodoPagamento, string> = {
    pix: 'PIX',
    dinheiro: 'Dinheiro',
    credito: 'Cartao de Credito',
    debito: 'Cartao de Debito',
  }
  return map[metodo] || metodo
}

function formatarEndereco(pedido: Pedido): string {
  if (pedido.modalidade === 'retirada') return 'Modalidade: Retirada'
  if (!pedido.enderecoEntrega) return 'Endereco nao informado'
  const e = pedido.enderecoEntrega
  const parts = [e.logradouro, e.numero, e.bairro, e.cidade].filter(Boolean)
  return `Endereco: ${parts.join(', ')}`
}

export function gerarMensagemRecebimento(pedido: Pedido, nomeCliente: string): string {
  const linhasBase: string[] = [
    `${getSaudacao()}, ${nomeCliente}!`,
    '',
    'Pedido recebido e em preparo.',
    '',
    `Pedido: #${pedido.numeroPedido}`,
    '',
    'Itens:',
    formatarItens(pedido),
    '',
    `Subtotal: R$ ${pedido.subtotal.toFixed(2).replace('.', ',')}`,
  ]

  if (pedido.modalidade !== 'retirada') {
    const freteTexto = pedido.taxaEntrega > 0
      ? `Frete: R$ ${pedido.taxaEntrega.toFixed(2).replace('.', ',')}`
      : 'Frete: Gratis'
    linhasBase.push(freteTexto)
  }

  const linhas: string[] = [
    ...linhasBase,
    `Total: R$ ${pedido.total.toFixed(2).replace('.', ',')}`,
    '',
    `Pagamento: ${formatarPagamento(pedido.formaPagamento)}`,
    formatarEndereco(pedido),
    '',
    'Agradecemos a preferencia!',
  ]

  return linhas.join('\n')
}

export function gerarMensagemContato(pedido: Pedido, nomeCliente: string): string {
  const linhas: string[] = [
    `${getSaudacao()}, ${nomeCliente}!`,
    '',
    `Estamos entrando em contato referente ao seu pedido #${pedido.numeroPedido}.`,
    '',
    'Itens:',
    formatarItens(pedido),
    '',
    `Total: R$ ${pedido.total.toFixed(2).replace('.', ',')}`,
    '',
    'Como podemos ajudar?',
  ]

  return linhas.join('\n')
}

export function gerarMensagemEntrega(pedido: Pedido, nomeCliente: string): string {
  const linhas: string[] = [
    `Ola, ${nomeCliente}!`,
    '',
    `Seu pedido #${pedido.numeroPedido} saiu para entrega.`,
    '',
    formatarEndereco(pedido),
    '',
    `Total: R$ ${pedido.total.toFixed(2).replace('.', ',')}`,
    '',
    'Obrigado pela preferencia!',
  ]

  return linhas.join('\n')
}

export function gerarMensagemRetirada(pedido: Pedido, nomeCliente: string): string {
  const linhas: string[] = [
    `Ola, ${nomeCliente}!`,
    '',
    `Seu pedido #${pedido.numeroPedido} esta pronto para retirada.`,
    '',
    'Itens:',
    formatarItens(pedido),
    '',
    `Total: R$ ${pedido.total.toFixed(2).replace('.', ',')}`,
    '',
    'Obrigado pela preferencia!',
  ]

  return linhas.join('\n')
}

export function gerarUrlWhatsApp(telefone: string, mensagem: string): string {
  const numero = formatarTelefoneWhatsApp(telefone)
  const texto = encodeURIComponent(mensagem)
  return `https://wa.me/${numero}?text=${texto}`
}
