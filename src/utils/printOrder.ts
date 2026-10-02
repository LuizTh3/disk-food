/**
 * Helpers de formatação específicos para o comprovante de impressão térmica.
 * Reutiliza os formatadores gerais do projeto quando possível.
 */

import { ItemPedidoFirestore, Endereco, MetodoPagamento } from '../types'
import { formatarPreco, formatarDataPedido, formatarStatusPedido } from './formatters'

export { formatarPreco, formatarDataPedido, formatarStatusPedido }

type ItemFilhoPedido = NonNullable<ItemPedidoFirestore['itensFilhos']>[number]

export interface GrupoItensFilhosImpressao {
  subcategoriaTitulo: string
  itens: ItemFilhoPedido[]
}

/**
 * Retorna o texto de exibição de um item do pedido, incluindo variação.
 */
export const formatarNomeItem = (item: ItemPedidoFirestore): string => {
  if (item.nomeVariacao) {
    return `${item.nome} - ${item.nomeVariacao}`
  }
  return item.nome
}

/**
 * Retorna o texto dos itens filhos (subcategorias dinâmicas) de um item.
 */
export const formatarItensFilhos = (item: ItemPedidoFirestore): string => {
  if (!item.itensFilhos || item.itensFilhos.length === 0) {
    return ''
  }

  return item.itensFilhos
    .map((filho) => `${filho.quantidade}x ${filho.subcategoriaTitulo}: ${filho.itemNome}`)
    .join(' / ')
}

/**
 * Agrupa os itens filhos por subcategoria para evitar leitura ambígua na impressão.
 */
export const agruparItensFilhosPorSubcategoria = (
  item: ItemPedidoFirestore,
): GrupoItensFilhosImpressao[] => {
  if (!item.itensFilhos || item.itensFilhos.length === 0) {
    return []
  }

  const grupos = new Map<string, ItemFilhoPedido[]>()

  for (const filho of item.itensFilhos) {
    const titulo = filho.subcategoriaTitulo || 'Itens'
    const itensDoGrupo = grupos.get(titulo) || []
    itensDoGrupo.push(filho)
    grupos.set(titulo, itensDoGrupo)
  }

  return Array.from(grupos.entries()).map(([subcategoriaTitulo, itens]) => ({
    subcategoriaTitulo,
    itens,
  }))
}

/**
 * Retorna o endereço de entrega em uma única linha.
 */
export const formatarEnderecoEntrega = (endereco: Endereco): string => {
  const partes = [
    endereco.logradouro,
    endereco.numero,
    endereco.complemento,
    endereco.bairro,
    endereco.cidade,
  ].filter(Boolean)

  return partes.join(', ')
}

/**
 * Retorna o rótulo amigável da forma de pagamento.
 */
export const formatarFormaPagamento = (formaPagamento: MetodoPagamento): string => {
  const mapa: Record<MetodoPagamento, string> = {
    pix: 'Pix',
    dinheiro: 'Dinheiro',
    credito: 'Cartão de Crédito',
    debito: 'Cartão de Débito',
  }

  return mapa[formaPagamento] || formaPagamento
}

/**
 * Retorna o rótulo da modalidade de entrega.
 */
export const formatarModalidade = (modalidade: 'mesa' | 'delivery'): string => {
  return modalidade === 'delivery' ? 'Delivery' : 'Mesa'
}
