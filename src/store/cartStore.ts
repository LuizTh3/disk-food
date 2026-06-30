import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ItemCarrinho, ItemCardapio, ItemPedido, SelecaoDinamicaCarrinho, TipoPedido } from '../types'

interface CartState {
  itens: ItemCarrinho[]
  tipoPedido: TipoPedido | null
  mesaId: string | null
  mesaIdentificador: string | null
  adicionar: (itemId: string, quantidade?: number, nomeVariacao?: string, precoUnitario?: number) => void
  remover: (itemId: string) => void
  limpar: () => void
  setTipoPedido: (tipo: TipoPedido | null) => void
  setMesa: (mesaId: string, identificador: string) => void
  limparMesa: () => void
  obterQuantidade: (itemId: string) => number
  subtotal: (menuItens: ItemCardapio[]) => number
  obterItensComDetalhes: (menuItens: ItemCardapio[]) => ItemPedido[]
  adicionarItens: (novosItens: ItemCarrinho[]) => void
  adicionarProdutoDinamico: (produtoId: string, nome: string, precoBase: number, selecoes: SelecaoDinamicaCarrinho[], precoTotal: number) => void
  removerGrupo: (grupoId: string) => void
  limparIndisponiveis: (menuItens: ItemCardapio[]) => void
}

function extrairProdutoId(itemId: string): string {
  const varIdx = itemId.indexOf('__var_')
  if (varIdx !== -1) return itemId.slice(0, varIdx)
  const grupoIdx = itemId.indexOf('__grupo_')
  if (grupoIdx !== -1) return itemId.slice(0, grupoIdx)
  return itemId
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      itens: [],
      tipoPedido: null,
      mesaId: null,
      mesaIdentificador: null,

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

          if (existente.ehPaiDinamico && existente.grupoId) {
            return { itens: state.itens.filter((i) => i.grupoId !== existente.grupoId) }
          }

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

      setTipoPedido: (tipo) => set({ tipoPedido: tipo }),

      setMesa: (mesaId, identificador) => set({ mesaId, mesaIdentificador: identificador }),

      limparMesa: () => set({ mesaId: null, mesaIdentificador: null }),

      limpar: () => set({ itens: [], tipoPedido: null, mesaId: null, mesaIdentificador: null }),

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
            if (itemCarrinho.ehPaiDinamico) {
              const produtoId = extrairProdutoId(itemCarrinho.itemId)
              const item = menuItens.find((i) => i.id === produtoId)
              if (!item) return null
              const precoUnitario = itemCarrinho.precoUnitario || 0
              const valorItensFilhos = itemCarrinho.itensFilhos?.reduce(
                (acc, f) => acc + f.precoCobrado * f.quantidade, 0
              ) || 0
              const precoBase = itemCarrinho.precoBase ?? (precoUnitario - valorItensFilhos)
              return {
                itemId: itemCarrinho.itemId,
                nome: item.nome,
                precoUnitario,
                precoBase,
                quantidade: itemCarrinho.quantidade,
                precoTotal: precoUnitario * itemCarrinho.quantidade,
                itensFilhos: itemCarrinho.itensFilhos,
              } as ItemPedido
            }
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

      adicionarProdutoDinamico: (produtoId: string, _nome: string, _precoBase: number, selecoes: SelecaoDinamicaCarrinho[], precoTotal: number) => {
        set((state) => {
          const grupoId = selecoes.length > 0 ? selecoes[0].grupoId : `dinamico_${produtoId}_${Date.now()}`

          const paiJaExiste = state.itens.find(
            (i) => i.grupoId === grupoId && i.ehPaiDinamico
          )
          if (paiJaExiste) return state

          const grupoMatchers = state.itens.filter((i) => i.grupoId === grupoId)
          if (grupoMatchers.length > 0) return state

          const pai: ItemCarrinho = {
            itemId: `${produtoId}__grupo_${grupoId}`,
            quantidade: 1,
            precoUnitario: precoTotal,
            precoBase: _precoBase,
            grupoId,
            ehPaiDinamico: true,
            itensFilhos: selecoes,
          }

          return { itens: [...state.itens, pai] }
        })
      },

      removerGrupo: (grupoId: string) => {
        set((state) => ({
          itens: state.itens.filter((i) => i.grupoId !== grupoId),
        }))
      },

      limparIndisponiveis: (menuItens: ItemCardapio[]) => {
        set((state) => {
          const removidos: ItemCarrinho[] = []

          const novosItens = state.itens.filter((itemCarrinho) => {
            if (itemCarrinho.ehPaiDinamico) {
              const produtoId = extrairProdutoId(itemCarrinho.itemId)
              const itemMenu = menuItens.find((i) => i.id === produtoId)
              if (!itemMenu || !itemMenu.disponivel) {
                removidos.push(itemCarrinho)
                return false
              }
              if (itemCarrinho.itensFilhos) {
                const temInativo = itemCarrinho.itensFilhos.some((filho) => {
                  const subAtivo = itemMenu.subcategorias?.some(
                    (s) => s.itens.some((i) => i.id === filho.itemId && !(i.ativo ?? true))
                  )
                  return subAtivo
                })
                if (temInativo) {
                  removidos.push(itemCarrinho)
                  return false
                }
              }
              return true
            }

            if (itemCarrinho.precoUnitario !== undefined) return true

            const produtoId = extrairProdutoId(itemCarrinho.itemId)
            const itemMenu = menuItens.find((i) => i.id === produtoId)
            if (!itemMenu || !itemMenu.disponivel) {
              removidos.push(itemCarrinho)
              return false
            }
            return true
          })

          if (removidos.length > 0) {
            console.warn('[Carrinho] Itens removidos por indisponibilidade:', removidos.map((r) => r.itemId))
          }
          return { itens: novosItens }
        })
      },
    }),
    {
      name: 'diskfood-cart',
      partialize: (state) => ({ itens: state.itens, tipoPedido: state.tipoPedido, mesaId: state.mesaId, mesaIdentificador: state.mesaIdentificador }),
    }
  )
)
