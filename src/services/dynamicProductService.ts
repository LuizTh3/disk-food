import { Produto, Subcategoria, SubcategoriaItem } from '../types'
import { produtosMock } from '../data/mock'

const DELAY = 200

function simularDelay<T>(dados: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(dados), DELAY))
}

const snapshotMap: Record<string, Record<string, boolean>> = {}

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

  async alternarAtivo(
    produtoId: string,
    subcategoriaId: string,
    itemId?: string
  ): Promise<void> {
    const produto = produtosMock.find((p) => p.id === produtoId && p.tipo === 'dinamico')
    if (!produto || !produto.subcategorias) return

    const subIdx = produto.subcategorias.findIndex((s) => s.id === subcategoriaId)
    if (subIdx === -1) return

    const sub = { ...produto.subcategorias[subIdx] }

    if (!itemId) {
      const novoAtivo = !(sub.ativo ?? true)
      sub.ativo = novoAtivo
      if (!novoAtivo) {
        snapshotMap[subcategoriaId] = {}
        sub.itens = sub.itens.map((item) => {
          snapshotMap[subcategoriaId][item.id] = item.ativo ?? true
          return { ...item, ativo: false }
        })
      } else {
        sub.itens = sub.itens.map((item) => ({
          ...item,
          ativo: snapshotMap[subcategoriaId]?.[item.id] ?? true,
        }))
      }
    } else {
      const itemIdx = sub.itens.findIndex((i) => i.id === itemId)
      if (itemIdx === -1) return
      const item = { ...sub.itens[itemIdx] }
      item.ativo = !(item.ativo ?? true)
      sub.itens = [
        ...sub.itens.slice(0, itemIdx),
        item,
        ...sub.itens.slice(itemIdx + 1),
      ]
    }

    produto.subcategorias[subIdx] = sub
    return simularDelay(undefined)
  },
}
