import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ItemCarrinho, ItemCardapio, ItemPedido } from '../types'

interface CartState {
  itens: ItemCarrinho[]
  adicionar: (itemId: string, quantidade?: number, nomeVariacao?: string, precoUnitario?: number) => void
  remover: (itemId: string) => void
  limpar: () => void
  obterQuantidade: (itemId: string) => number
  subtotal: (menuItens: ItemCardapio[]) => number
  obterItensComDetalhes: (menuItens: ItemCardapio[]) => ItemPedido[]
  adicionarItens: (novosItens: ItemCarrinho[]) => void
}

function extrairProdutoId(itemId: string): string {
  const idx = itemId.indexOf('__var_')
  return idx === -1 ? itemId : itemId.slice(0, idx)
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      itens: [],

      adicionar: (itemId: string, quantidade = 1, nomeVariacao?: string, precoUnitario?: number) => {
        set((state) => {
          const existente = state.itens.find((i) => i.itemId === itemId)
          if (existente) {
            return {
              itens: state.itens.map((i) =>
                i.itemId === itemId ? { ...i, quantidade: i.quantidade + quantidade } : i
              ),
            }
          }
          return { itens: [...state.itens, { itemId, quantidade, nomeVariacao, precoUnitario }] }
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
          if (itemCarrinho.precoUnitario !== undefined) {
            return acc + itemCarrinho.precoUnitario * itemCarrinho.quantidade
          }
          const produtoId = extrairProdutoId(itemCarrinho.itemId)
          const item = menuItens.find((i) => i.id === produtoId)
          if (!item) return acc
          return acc + item.preco * itemCarrinho.quantidade
        }, 0)
      },

      obterItensComDetalhes: (menuItens: ItemCardapio[]) => {
        return get().itens
          .map((itemCarrinho) => {
            const produtoId = extrairProdutoId(itemCarrinho.itemId)
            const item = menuItens.find((i) => i.id === produtoId)
            if (!item) return null
            const precoUnitario = itemCarrinho.precoUnitario ?? item.preco
            return {
              itemId: itemCarrinho.itemId,
              nome: item.nome,
              ...(itemCarrinho.nomeVariacao ? { nomeVariacao: itemCarrinho.nomeVariacao } : {}),
              precoUnitario,
              quantidade: itemCarrinho.quantidade,
              precoTotal: precoUnitario * itemCarrinho.quantidade,
            } as ItemPedido
          })
          .filter((item): item is ItemPedido => item !== null)
      },

      adicionarItens: (novosItens: ItemCarrinho[]) => {
        set((state) => {
          const mapa = new Map<string, ItemCarrinho>()

          for (const item of state.itens) {
            mapa.set(item.itemId, { ...item })
          }

          for (const item of novosItens) {
            const existente = mapa.get(item.itemId)
            if (existente) {
              mapa.set(item.itemId, {
                ...existente,
                quantidade: existente.quantidade + item.quantidade,
              })
            } else {
              mapa.set(item.itemId, { ...item })
            }
          }

          return { itens: Array.from(mapa.values()) }
        })
      },
    }),
    {
      name: 'diskfood-cart',
      partialize: (state) => ({ itens: state.itens }),
    }
  )
)
