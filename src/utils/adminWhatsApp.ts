/**
 * Utilitários de geração de mensagens WhatsApp para o painel admin.
 */

import { Pedido, MetodoPagamento } from '../types'
import { formatarFretePedido, obterResumoTotalCliente } from './frete'

function getSaudacao(): string {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

function formatarTelefoneWhatsApp(telefone: string): string {
  return telefone.replace(/\D/g, '')
}

function formatarItensDetalhados(pedido: Pedido): string {
  return pedido.itens
    .map((item) => {
      const linhas: string[] = []
      const precoExibido = item.precoBase ?? item.precoUnitario
      linhas.push(`${item.quantidade}x ${item.nome}${item.nomeVariacao ? ` (${item.nomeVariacao})` : ''} - R$ ${precoExibido.toFixed(2).replace('.', ',')}`)
      if (item.itensFilhos && item.itensFilhos.length > 0) {
        for (const filho of item.itensFilhos) {
          const valor = filho.precoCobrado > 0
            ? `R$ ${(filho.precoCobrado * filho.quantidade).toFixed(2).replace('.', ',')}`
            : ''
          linhas.push(`  ${filho.quantidade}x ${filho.subcategoriaTitulo}: ${filho.itemNome}${valor ? ` - ${valor}` : ''}`)
        }
      }
      return linhas.join('\n')
    })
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
  if (pedido.modalidade === 'mesa') {
    let texto = `Mesa: ${pedido.mesaIdentificador || 'Nao informada'}`
    if (pedido.nomeCliente) texto += `\nCliente: ${pedido.nomeCliente}`
    if (pedido.contato) texto += `\nContato: ${pedido.contato}`
    return texto
  }
  if (!pedido.enderecoEntrega) return 'Endereco nao informado'
  const e = pedido.enderecoEntrega
  const parts = [e.logradouro, e.numero, e.bairro, e.cidade].filter(Boolean)
  let texto = `Endereco de entrega: ${parts.join(', ')}`
  texto += `\n`
  if (e.referencia) {
    texto += `\nPonto de referencia: ${e.referencia}`
  }
  return texto
}

export function gerarMensagemRecebimento(pedido: Pedido, nomeCliente: string): string {
  const linhas: string[] = [
    `${getSaudacao()}, ${nomeCliente}! Recebemos o seu pedido #${pedido.numeroPedido}. Confira os detalhes:`,
    '',
    'Itens do pedido:',
    formatarItensDetalhados(pedido),
    '',
  ]

  if (pedido.modalidade === 'mesa') {
    linhas.push(formatarEndereco(pedido))
    linhas.push('')
    linhas.push(`Total: R$ ${pedido.total.toFixed(2).replace('.', ',')}`)
    linhas.push('')
    linhas.push('Agradecemos pela preferência!')
  } else {
    const resumoTotal = obterResumoTotalCliente(pedido)

    linhas.push(`Forma de pagamento: ${formatarPagamento(pedido.formaPagamento)}`)
    linhas.push('')
    linhas.push(formatarEndereco(pedido))
    linhas.push(
      '',
      `Subtotal dos produtos: R$ ${pedido.subtotal.toFixed(2).replace('.', ',')}`,
      '',
      `Taxa de entrega: ${formatarFretePedido(pedido)}`,
      '',
      `*${resumoTotal.rotulo}: ${resumoTotal.valor}*`,
      '',
      '*Por favor, confirme se deseja prosseguir com o pedido informando "SIM" nesta conversa.*',
    )
  }

  return linhas.join('\n')
}

export function gerarMensagemContato(pedido: Pedido, nomeCliente: string): string {
  const linhas: string[] = [
    `${getSaudacao()}, ${nomeCliente}!`,
    '',
    'Aqui esta o resumo do seu pedido:',
    '',
    formatarItensDetalhados(pedido),
    '',
    `Total: R$ ${pedido.total.toFixed(2).replace('.', ',')}`,
  ]

  return linhas.join('\n')
}

export function gerarMensagemEntrega(_pedido: Pedido, nomeCliente: string): string {
  const linhas: string[] = [
    `Oba, ${nomeCliente}! O seu pedido ja saiu para entrega!`,
    '',
    'Fique atento ao seu celular, em breve o motoboy chegará.',
    '',
    'Obrigado pela preferência!!',
  ]

  return linhas.join('\n')
}

export function gerarUrlWhatsApp(telefone: string, mensagem: string): string {
  const numero = formatarTelefoneWhatsApp(telefone)
  const texto = encodeURIComponent(mensagem)
  return `https://wa.me/${numero}?text=${texto}`
}
