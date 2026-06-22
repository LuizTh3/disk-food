import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ItemCarrinho, ItemCardapio, ItemPedido } from '../types'

interface CartState {
  itens: ItemCarrinho[]
  adicionar: (itemId: string) => void
  remover: (itemId: string) => void
  limpar: () => void
  obterQuantidade: (itemId: string) => number
  subtotal: (menuItens: ItemCardapio[]) => number
  obterItensComDetalhes: (menuItens: ItemCardapio[]) => ItemPedido[]
  adicionarItens: (novosItens: ItemCarrinho[]) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      itens: [],

      adicionar: (itemId: string) => {
        set((state) => {
          const existente = state.itens.find((i) => i.itemId === itemId)
          if (existente) {
            return {
              itens: state.itens.map((i) =>
                i.itemId === itemId ? { ...i, quantidade: i.quantidade + 1 } : i
              ),
            }
          }
          return { itens: [...state.itens, { itemId, quantidade: 1 }] }
        })
      },

      remover: (itemId: string) => {
        set((state) => {
          const existente = state.itens.find((i) => i.itemId === itemId)
          if (!existente) return state

          if (existente.quantidade <= 1) {
            return { itens: state.itens.filter((i) => i.itemId !== itemId) }
          }

          return {
            itens: state.itens.map((i) =>
              i.itemId === itemId ? { ...i, quantidade: i.quantidade - 1 } : i
            ),
          }
        })
      },

      limpar: () => set({ itens: [] }),

      obterQuantidade: (itemId: string) => {
        const item = get().itens.find((i) => i.itemId === itemId)
        return item?.quantidade ?? 0
      },

      subtotal: (menuItens: ItemCardapio[]) => {
        return get().itens.reduce((acc, itemCarrinho) => {
          const item = menuItens.find((i) => i.id === itemCarrinho.itemId)
          if (!item) return acc
          return acc + item.preco * itemCarrinho.quantidade
        }, 0)
      },

      obterItensComDetalhes: (menuItens: ItemCardapio[]) => {
        return get().itens
          .map((itemCarrinho) => {
            const item = menuItens.find((i) => i.id === itemCarrinho.itemId)
            if (!item) return null
            return {
              itemId: itemCarrinho.itemId,
              nome: item.nome,
              precoUnitario: item.preco,
              quantidade: itemCarrinho.quantidade,
              precoTotal: item.preco * itemCarrinho.quantidade,
            }
          })
          .filter((item): item is ItemPedido => item !== null)
      },

      adicionarItens: (novosItens: ItemCarrinho[]) => {
        set((state) => {
          const mapa = new Map<string, number>()

          for (const item of state.itens) {
            mapa.set(item.itemId, item.quantidade)
          }

          for (const item of novosItens) {
            const atual = mapa.get(item.itemId) || 0
            mapa.set(item.itemId, atual + item.quantidade)
          }

          const itensMergeados: ItemCarrinho[] = []
          for (const [itemId, quantidade] of mapa) {
            itensMergeados.push({ itemId, quantidade })
          }

          return { itens: itensMergeados }
        })
      },
    }),
    {
      name: 'diskfood-cart',
      partialize: (state) => ({ itens: state.itens }),
    }
  )
)
