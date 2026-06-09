/**
 * Funções puras de validação para o formulário de pedido.
 */

/**
 * Valida o nome do cliente.
 * Deve ter pelo menos 3 caracteres.
 */
export function validarNome(nome: string): string | null {
  if (nome.trim().length < 3) {
    return 'Nome deve ter pelo menos 3 caracteres'
  }
  return null
}

/**
 * Valida o número de contato.
 * Deve ter pelo menos 10 dígitos numéricos.
 */
export function validarContato(contato: string): string | null {
  const digitos = contato.replace(/\D/g, '')
  if (digitos.length < 10) {
    return 'Número inválido'
  }
  return null
}

/**
 * Valida o endereço de entrega.
 * Deve ter pelo menos 10 caracteres.
 */
export function validarEndereco(endereco: string): string | null {
  if (endereco.trim().length < 10) {
    return 'Endereço muito curto'
  }
  return null
}

/**
 * Valida o valor do troco.
 * Se preenchido, deve ser numérico e maior ou igual ao subtotal.
 */
export function validarTroco(troco: string, subtotal: number): string | null {
  if (troco.trim() === '') {
    return null
  }

  const valor = parseFloat(troco.replace(',', '.'))
  if (isNaN(valor)) {
    return 'Valor de troco inválido'
  }

  if (valor < subtotal) {
    return 'Troco deve ser maior ou igual ao subtotal'
  }

  return null
}
