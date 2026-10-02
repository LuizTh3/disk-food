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

export const validarIdentificadorMesa = (identificador: string, existentes: string[]): string | null => {
  if (!identificador || identificador.trim().length === 0) {
    return 'O identificador da mesa não pode estar vazio.'
  }
  if (existentes.includes(identificador.trim().toLowerCase())) {
    return 'Já existe uma mesa com este identificador.'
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

export const validarCampoEndereco = (valor: string, campo: string): string | null => {
  if (!valor || valor.trim().length === 0) {
    return `Informe ${campo}.`
  }
  return null
}

export const validarEndereco = (
  endereco: { bairro: string; logradouro: string; numero: string },
): string | null => {
  if (validarCampoEndereco(endereco.bairro, 'o bairro')) {
    return 'Informe o bairro.'
  }
  if (validarCampoEndereco(endereco.logradouro, 'a rua')) {
    return 'Informe a rua.'
  }
  if (validarCampoEndereco(endereco.numero, 'o número')) {
    return 'Informe o número.'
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

export const validarSubcategoria = (subcategoria: {
  titulo: string
  modo: string
  limite: number
}): string | null => {
  if (!subcategoria.titulo || subcategoria.titulo.trim().length < 2) {
    return 'O título da subcategoria deve ter no mínimo 2 caracteres.'
  }
  if (!['gratuito', 'pago'].includes(subcategoria.modo)) {
    return 'Selecione um modo de precificação válido.'
  }
  if (subcategoria.limite < 0) {
    return 'O limite não pode ser negativo.'
  }
  return null
}

export const validarSubcategoriaItem = (item: {
  nome: string
  valor: number
}): string | null => {
  if (!item.nome || item.nome.trim().length < 2) {
    return 'O nome do item deve ter no mínimo 2 caracteres.'
  }
  if (item.valor < 0) {
    return 'O valor não pode ser negativo.'
  }
  return null
}

export const validarSubcategorias = (subcategorias: {
  titulo: string
  modo: string
  limite: number
  itens: { nome: string; valor: number }[]
}[]): string | null => {
  if (!subcategorias || subcategorias.length === 0) {
    return 'Adicione ao menos uma subcategoria.'
  }
  for (const sub of subcategorias) {
    const erroSub = validarSubcategoria(sub)
    if (erroSub) return `Subcategoria "${sub.titulo}": ${erroSub}`
    if (!sub.itens || sub.itens.length === 0) {
      return `Subcategoria "${sub.titulo}": adicione ao menos um item.`
    }
    for (const item of sub.itens) {
      const erroItem = validarSubcategoriaItem(item)
      if (erroItem) return `Item "${item.nome}" em "${sub.titulo}": ${erroItem}`
    }
  }
  return null
}

export const validarSenha = (senha: string): string | null => {
  if (!senha || senha.length < 6) {
    return 'A senha deve ter no mínimo 6 caracteres.'
  }
  if (!/[a-zA-Z]/.test(senha)) {
    return 'A senha deve conter pelo menos 1 letra.'
  }
  if (!/[0-9]/.test(senha)) {
    return 'A senha deve conter pelo menos 1 número.'
  }
  return null
}

export const validarMotivo = (motivo: string): string | null => {
  if (!motivo || motivo.trim().length < 3) {
    return 'Informe o motivo (mínimo 3 caracteres).'
  }
  return null
}
