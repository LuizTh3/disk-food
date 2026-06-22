/**
 * Utilitários de hash para geração de identificadores únicos.
 */

export async function gerarUidDoTelefone(telefone: string): Promise<string> {
  const normalizado = telefone.startsWith('+')
    ? telefone.replace(/\D/g, '')
    : `55${telefone.replace(/\D/g, '')}`

  const encoder = new TextEncoder()
  const data = encoder.encode(normalizado)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}
