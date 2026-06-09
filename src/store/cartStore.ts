import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ItemCarrinho } from '../types'

interface CartState {
  itens: ItemCarrinho[]
  adicionar: (itemId: string) => void
  remover: (itemId: string) => void
  limpar: () => void
  obterQuantidade: (itemId: string) => number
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
    }),
    {
      name: 'diskfood-cart',
      partialize: (state) => ({ itens: state.itens }),
    }
  )
)
