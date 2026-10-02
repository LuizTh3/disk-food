import { Endereco } from '../types'

export const criarEnderecoEntrega = (
  logradouro: string,
  numero: string,
  bairro: string,
  referencia?: string,
): Endereco => ({
  logradouro: logradouro.trim(),
  numero: numero.trim(),
  bairro: bairro.trim(),
  cidade: '',
  ...(referencia?.trim() ? { referencia: referencia.trim() } : {}),
})

export const enderecoEstruturadoEstaPreenchido = (
  endereco?: Endereco | null,
): endereco is Endereco => {
  if (!endereco) return false

  return Boolean(
    endereco.logradouro?.trim() &&
      endereco.numero?.trim() &&
      endereco.bairro?.trim(),
  )
}

export const formatarLinhaEndereco = (endereco: Endereco): string => {
  const logradouro = endereco.logradouro?.trim()
  const numero = endereco.numero?.trim()
  const bairro = endereco.bairro?.trim()

  if (logradouro && numero && bairro) {
    return `${logradouro}, ${numero} - ${bairro}`
  }

  return [logradouro, numero, bairro, endereco.cidade?.trim()]
    .filter(Boolean)
    .join(', ')
}

export const formatarEnderecoComRotulo = (endereco: Endereco): string => {
  return `Endereço: ${formatarLinhaEndereco(endereco)}`
}

export const formatarReferenciaComRotulo = (endereco: Endereco): string => {
  return endereco.referencia?.trim()
    ? `Ponto de referência: ${endereco.referencia.trim()}`
    : 'Ponto de referência:'
}
