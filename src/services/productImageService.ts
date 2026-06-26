import { produtoService } from './produtoService'

export async function resolverImagemProduto(produtoId: string, imagemUrl?: string | null): Promise<string | null> {
  if (imagemUrl) return imagemUrl

  try {
    const produtos = await produtoService.list({ ativo: true })
    const produto = produtos.find((p) => p.id === produtoId)
    return produto?.imagemUrl || null
  } catch {
    return null
  }
}

export async function resolverImagensItens(
  itens: Array<{ produtoId: string; imagemUrl?: string | null }>
): Promise<Record<string, string | null>> {
  const resultado: Record<string, string | null> = {}

  for (const item of itens) {
    resultado[item.produtoId] = await resolverImagemProduto(item.produtoId, item.imagemUrl)
  }

  return resultado
}
