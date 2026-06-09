/**
 * Funções utilitárias de formatação.
 */

import { CONFIG } from '../constants/config'

/**
 * Formata um valor numérico como preço em reais.
 */
export function formatarPreco(valor: number): string {
  return new Intl.NumberFormat(CONFIG.locale, {
    style: 'currency',
    currency: CONFIG.currency,
  }).format(valor)
}

/**
 * Aplica máscara de telefone no formato 68 9XXXX-XXXX.
 * Aceita apenas dígitos como entrada.
 */
export function aplicarMascaraTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, '')
  const ddd = digitos.slice(0, 2)
  const resto = digitos.slice(2)

  if (digitos.length <= 2) {
    return ddd
  }

  if (digitos.length <= 7) {
    return `${ddd} ${resto.slice(0, 4)}`
  }

  return `${ddd} ${resto.slice(0, 4)}-${resto.slice(4, 8)}`
}

/**
 * Extrai apenas os dígitos de uma string de telefone.
 */
export function extrairDigitosTelefone(valor: string): string {
  return valor.replace(/\D/g, '')
}

/**
 * Formata o subtotal como string legível.
 */
export function formatarSubtotal(valor: number): string {
  return `Subtotal: ${formatarPreco(valor)}`
}
