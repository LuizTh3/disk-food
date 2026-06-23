import { Produto, Subcategoria, SubcategoriaItem } from '../types'
import { produtosMock } from '../data/mock'

const DELAY = 200

function simularDelay<T>(dados: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(dados), DELAY))
}

export const dynamicProductService = {
  async listarDinamicos(): Promise<Produto[]> {
    const dinamicos = produtosMock.filter((p) => p.tipo === 'dinamico')
    return simularDelay(dinamicos)
  },

  async buscarPorId(id: string): Promise<Produto | null> {
    const produto = produtosMock.find((p) => p.id === id && p.tipo === 'dinamico')
    return simularDelay(produto || null)
  },

  async listarSubcategorias(produtoId: string): Promise<Subcategoria[]> {
    const produto = produtosMock.find((p) => p.id === produtoId && p.tipo === 'dinamico')
    if (!produto || !produto.subcategorias) return simularDelay([])
    return simularDelay([...produto.subcategorias].sort((a, b) => a.ordem - b.ordem))
  },

  async buscarSubcategoria(
    produtoId: string,
    subcategoriaId: string
  ): Promise<Subcategoria | null> {
    const produto = produtosMock.find((p) => p.id === produtoId && p.tipo === 'dinamico')
    if (!produto || !produto.subcategorias) return simularDelay(null)
    const sub = produto.subcategorias.find((s) => s.id === subcategoriaId)
    return simularDelay(sub || null)
  },

  async listarItens(
    produtoId: string,
    subcategoriaId: string
  ): Promise<SubcategoriaItem[]> {
    const produto = produtosMock.find((p) => p.id === produtoId && p.tipo === 'dinamico')
    if (!produto || !produto.subcategorias) return simularDelay([])
    const sub = produto.subcategorias.find((s) => s.id === subcategoriaId)
    return simularDelay(sub ? [...sub.itens].sort((a, b) => a.ordem - b.ordem) : [])
  },
}
