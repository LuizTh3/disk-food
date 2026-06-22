/**
 * Utilitários de formatação para o painel administrativo.
 */

export const formatarPreco = (preco: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco)
}

export const formatarTamanho = (quantidade: number, unidade: string): string => {
  return `${quantidade}${unidade}`
}

export const aplicarMascaraTelefone = (valor: string): string => {
  const digitos = valor.replace(/\D/g, '').slice(0, 11)
  if (digitos.length <= 2) return digitos
  if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7, 11)}`
}

export const extrairDigitosTelefone = (valor: string): string => {
  return valor.replace(/\D/g, '')
}

export const formatarFaixaPreco = (variacoes: { preco: number }[]): string => {
  if (!variacoes || variacoes.length === 0) return ''

  const precos = variacoes.map((v) => v.preco)
  const min = Math.min(...precos)
  const max = Math.max(...precos)

  if (min === max) {
    return formatarPreco(min)
  }

  return `${formatarPreco(min)} – ${formatarPreco(max)}`
}

export const formatarCelularE164 = (valor: string): string => {
  const digitos = valor.replace(/\D/g, '')
  return `+55${digitos}`
}

export const formatarDataPedido = (data: Date): string => {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(data)
}

export const formatarStatusPedido = (status: string): string => {
  const mapa: Record<string, string> = {
    recebido: 'Recebido',
    em_preparo: 'Em preparo',
    saiu_para_entrega: 'Saiu para entrega',
    pronto_para_retirada: 'Pronto para retirada',
    entregue: 'Entregue',
    retirado: 'Retirado',
    cancelado: 'Cancelado',
  }
  return mapa[status] || status
}
