/**
 * Utilitários de validação para formulários do painel administrativo.
 */

export const validarNome = (nome: string): string | null => {
  if (!nome || nome.trim().length < 2) {
    return 'O nome deve ter no mínimo 2 caracteres.'
  }
  return null
}

export const validarOrdem = (ordem: number): string | null => {
  if (!Number.isInteger(ordem) || ordem <= 0) {
    return 'A ordem deve ser um número inteiro positivo.'
  }
  return null
}

export const validarPreco = (preco: number): string | null => {
  if (preco === undefined || preco === null || preco <= 0) {
    return 'O preço deve ser maior que zero.'
  }
  return null
}

export const validarWhatsApp = (whatsapp: string): string | null => {
  const regex = /^55689\d{8}$/
  if (!regex.test(whatsapp)) {
    return 'O número deve estar no formato 55689XXXXXXXX.'
  }
  return null
}

export const validarImagem = (file: File): string | null => {
  const tiposAceitos = ['image/jpeg', 'image/png', 'image/webp']
  const tamanhoMaximo = 10 * 1024 * 1024 // 10MB

  if (!tiposAceitos.includes(file.type)) {
    return 'Formato inválido. Aceitos: JPEG, PNG, WebP.'
  }

  if (file.size > tamanhoMaximo) {
    return 'O arquivo excede o limite de 10MB.'
  }

  return null
}

export const validarVariacoes = (variacoes: { quantidade: number; unidade: string; preco: number }[]): string | null => {
  if (!variacoes || variacoes.length < 2) {
    return 'Adicione no mínimo 2 variações.'
  }

  for (const v of variacoes) {
    if (!v.quantidade || v.quantidade <= 0) {
      return 'A quantidade deve ser maior que zero.'
    }
    if (!v.unidade) {
      return 'Selecione uma unidade de medida.'
    }
    if (v.preco === undefined || v.preco === null || v.preco <= 0) {
      return 'O preço da variação deve ser maior que zero.'
    }
  }

  return null
}

export const validarContato = (contato: string): string | null => {
  const digitos = contato.replace(/\D/g, '')
  if (digitos.length < 10) {
    return 'Informe um número de telefone válido com DDD.'
  }
  return null
}

export const validarEndereco = (endereco: string): string | null => {
  if (!endereco || endereco.trim().length < 10) {
    return 'Informe um endereço completo (mínimo 10 caracteres).'
  }
  return null
}

export const validarTroco = (troco: string, subtotal: number): string | null => {
  if (!troco.trim()) return null
  const valor = parseFloat(troco.replace(',', '.'))
  if (isNaN(valor) || valor < subtotal) {
    return 'O valor do troco deve ser maior ou igual ao total do pedido.'
  }
  return null
}

export const gerarNomeSeguro = (nomeOriginal: string): string => {
  const extensao = nomeOriginal.split('.').pop() || 'jpg'
  const uuid = crypto.randomUUID()
  return `${uuid}.${extensao}`
}

export const validarCelular = (celular: string): string | null => {
  const digitos = celular.replace(/\D/g, '')
  if (digitos.length !== 11) {
    return 'Informe um número de celular válido com DDD (11 dígitos).'
  }
  return null
}

export const validarCelularE164 = (celular: string): string | null => {
  const numero = celular.startsWith('+') ? celular : `+55${celular.replace(/\D/g, '')}`
  const regex = /^\+55\d{11}$/
  if (!regex.test(numero)) {
    return 'Número de celular inválido.'
  }
  return null
}
