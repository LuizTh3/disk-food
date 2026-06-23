import { useState, useCallback, useMemo } from 'react'
import { Subcategoria, SelecaoDinamicaCarrinho } from '../types'

export function useDynamicProductModal(
  produtoId: string,
  _precoBase: number,
  subcategorias: Subcategoria[]
) {
  const [selecoes, setSelecoes] = useState<Record<string, number>>({})

  const getTotalSelecionado = useCallback(
    (subcategoriaId: string): number => {
      const sub = subcategorias.find((s) => s.id === subcategoriaId)
      if (!sub) return 0
      return sub.itens.reduce((acc, item) => acc + (selecoes[item.id] || 0), 0)
    },
    [selecoes, subcategorias]
  )

  const isLimitAtingido = useCallback(
    (subcategoriaId: string): boolean => {
      const sub = subcategorias.find((s) => s.id === subcategoriaId)
      if (!sub || sub.limite === 0) return true
      return getTotalSelecionado(subcategoriaId) >= sub.limite
    },
    [getTotalSelecionado, subcategorias]
  )

  const getLimiteEfetivo = useCallback(
    (subcategoriaId: string): number => {
      const sub = subcategorias.find((s) => s.id === subcategoriaId)
      if (!sub) return 0
      return Math.min(sub.limite, sub.itens.length)
    },
    [subcategorias]
  )

  const getQuantidadeGratisDisponivel = useCallback(
    (subcategoriaId: string): number => {
      const limite = getLimiteEfetivo(subcategoriaId)
      return Math.max(0, limite - getTotalSelecionado(subcategoriaId))
    },
    [getLimiteEfetivo, getTotalSelecionado]
  )

  const isItemGratuito = useCallback(
    (subcategoriaId: string, itemId: string): boolean => {
      const sub = subcategorias.find((s) => s.id === subcategoriaId)
      if (!sub) return false
      const item = sub.itens.find((i) => i.id === itemId)
      if (!item) return false
      return item.valor === 0 || sub.modo === 'gratuito'
    },
    [subcategorias]
  )

  const incrementar = useCallback(
    (subcategoriaId: string, itemId: string) => {
      setSelecoes((prev) => {
        const sub = subcategorias.find((s) => s.id === subcategoriaId)
        if (!sub || sub.limite === 0) return prev

        const totalAtual = getTotalSelecionado(subcategoriaId)
        if (totalAtual >= sub.limite) return prev

        return { ...prev, [itemId]: (prev[itemId] || 0) + 1 }
      })
    },
    [getTotalSelecionado, subcategorias]
  )

  const decrementar = useCallback(
    (itemId: string) => {
      setSelecoes((prev) => {
        const atual = prev[itemId] || 0
        if (atual <= 0) return prev
        const nova = { ...prev }
        if (atual <= 1) {
          delete nova[itemId]
        } else {
          nova[itemId] = atual - 1
        }
        return nova
      })
    },
    []
  )

  const getPrecoCobrado = useCallback(
    (subcategoriaId: string, itemId: string): number => {
      const sub = subcategorias.find((s) => s.id === subcategoriaId)
      if (!sub) return 0
      const item = sub.itens.find((i) => i.id === itemId)
      if (!item) return 0

      if (item.valor === 0) return 0
      if (sub.modo === 'gratuito') return 0
      return item.valor
    },
    [subcategorias]
  )

  const getPrecoTotal = useCallback((): number => {
    let total = 0
    for (const sub of subcategorias) {
      if (sub.modo === 'gratuito') continue

      for (const item of sub.itens) {
        const qtd = selecoes[item.id] || 0
        if (qtd > 0) {
          total += item.valor * qtd
        }
      }
    }
    return total
  }, [selecoes, subcategorias])

  const getSelecoesParaCarrinho = useCallback((): SelecaoDinamicaCarrinho[] => {
    const grupoId = `dinamico_${produtoId}_${Date.now()}`
    const resultado: SelecaoDinamicaCarrinho[] = []

    for (const sub of subcategorias) {
      for (const item of sub.itens) {
        const qtd = selecoes[item.id] || 0
        if (qtd > 0) {
          resultado.push({
            grupoId,
            produtoId,
            subcategoriaId: sub.id,
            subcategoriaTitulo: sub.titulo,
            itemId: item.id,
            itemNome: item.nome,
            quantidade: qtd,
            precoCobrado: getPrecoCobrado(sub.id, item.id),
            modo: sub.modo,
          })
        }
      }
    }

    return resultado
  }, [getPrecoCobrado, produtoId, selecoes, subcategorias])

  const temSelecao = useMemo(
    () => Object.values(selecoes).some((qtd) => qtd > 0),
    [selecoes]
  )

  const limpar = useCallback(() => {
    setSelecoes({})
  }, [])

  return {
    selecoes,
    getTotalSelecionado,
    isLimitAtingido,
    getQuantidadeGratisDisponivel,
    isItemGratuito,
    incrementar,
    decrementar,
    getPrecoCobrado,
    getPrecoTotal,
    getSelecoesParaCarrinho,
    temSelecao,
    limpar,
  }
}
