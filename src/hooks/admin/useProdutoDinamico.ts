import { useState, useCallback } from 'react'
import { Subcategoria, SubcategoriaItem } from '../../types'
import { validarSubcategorias } from '../../utils/validators'

function gerarId(): string {
  return crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useProdutoDinamico() {
  const [subcategorias, setSubcategorias] = useState<Subcategoria[]>([])
  const [erro, setErro] = useState<string | null>(null)

  const adicionarSubcategoria = useCallback(() => {
    const nova: Subcategoria = {
      id: gerarId(),
      titulo: '',
      modo: 'gratuito',
      limite: 1,
      itens: [],
      ordem: subcategorias.length,
    }
    setSubcategorias((prev) => [...prev, nova])
    setErro(null)
  }, [subcategorias.length])

  const removerSubcategoria = useCallback((id: string) => {
    setSubcategorias((prev) =>
      prev
        .filter((s) => s.id !== id)
        .map((s, i) => ({ ...s, ordem: i }))
    )
    setErro(null)
  }, [])

  const atualizarSubcategoria = useCallback(
    (id: string, campos: Partial<Pick<Subcategoria, 'titulo' | 'modo' | 'limite'>>) => {
      setSubcategorias((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...campos } : s))
      )
      setErro(null)
    },
    []
  )

  const adicionarItem = useCallback((subcategoriaId: string) => {
    const novo: SubcategoriaItem = {
      id: gerarId(),
      nome: '',
      valor: 0,
      ordem: 0,
    }
    setSubcategorias((prev) =>
      prev.map((s) =>
        s.id === subcategoriaId
          ? { ...s, itens: [...s.itens, { ...novo, ordem: s.itens.length }] }
          : s
      )
    )
    setErro(null)
  }, [])

  const removerItem = useCallback((subcategoriaId: string, itemId: string) => {
    setSubcategorias((prev) =>
      prev.map((s) =>
        s.id === subcategoriaId
          ? {
              ...s,
              itens: s.itens
                .filter((i) => i.id !== itemId)
                .map((i, idx) => ({ ...i, ordem: idx })),
            }
          : s
      )
    )
    setErro(null)
  }, [])

  const atualizarItem = useCallback(
    (
      subcategoriaId: string,
      itemId: string,
      campos: Partial<Pick<SubcategoriaItem, 'nome' | 'valor'>>
    ) => {
      setSubcategorias((prev) =>
        prev.map((s) =>
          s.id === subcategoriaId
            ? {
                ...s,
                itens: s.itens.map((i) => (i.id === itemId ? { ...i, ...campos } : i)),
              }
            : s
        )
      )
      setErro(null)
    },
    []
  )

  const moverItem = useCallback(
    (subcategoriaId: string, itemId: string, direcao: 'cima' | 'baixo') => {
      setSubcategorias((prev) =>
        prev.map((s) => {
          if (s.id !== subcategoriaId) return s
          const idx = s.itens.findIndex((i) => i.id === itemId)
          if (idx === -1) return s
          if (direcao === 'cima' && idx === 0) return s
          if (direcao === 'baixo' && idx === s.itens.length - 1) return s
          const novos = [...s.itens]
          const trocaIdx = direcao === 'cima' ? idx - 1 : idx + 1
          ;[novos[idx], novos[trocaIdx]] = [novos[trocaIdx], novos[idx]]
          return { ...s, itens: novos.map((i, i2) => ({ ...i, ordem: i2 })) }
        })
      )
      setErro(null)
    },
    []
  )

  const alternarAtivoSubcategoria = useCallback((id: string) => {
    setSubcategorias((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s
        const novoAtivo = !(s.ativo ?? true)
        if (!novoAtivo) {
          return {
            ...s,
            ativo: false,
            itens: s.itens.map((i) => ({ ...i, ativo: false })),
          }
        }
        return {
          ...s,
          ativo: true,
          itens: s.itens.map((i) => ({ ...i, ativo: true })),
        }
      })
    )
    setErro(null)
  }, [])

  const alternarAtivoItem = useCallback((subcategoriaId: string, itemId: string) => {
    setSubcategorias((prev) =>
      prev.map((s) =>
        s.id === subcategoriaId
          ? {
              ...s,
              itens: s.itens.map((i) =>
                i.id === itemId ? { ...i, ativo: !(i.ativo ?? true) } : i
              ),
            }
          : s
      )
    )
    setErro(null)
  }, [])

  const moverSubcategoria = useCallback(
    (id: string, direcao: 'cima' | 'baixo') => {
      setSubcategorias((prev) => {
        const idx = prev.findIndex((s) => s.id === id)
        if (idx === -1) return prev
        if (direcao === 'cima' && idx === 0) return prev
        if (direcao === 'baixo' && idx === prev.length - 1) return prev
        const novos = [...prev]
        const trocaIdx = direcao === 'cima' ? idx - 1 : idx + 1
        ;[novos[idx], novos[trocaIdx]] = [novos[trocaIdx], novos[idx]]
        return novos.map((s, i) => ({ ...s, ordem: i }))
      })
      setErro(null)
    },
    []
  )

  const carregar = useCallback((dados: Subcategoria[]) => {
    setSubcategorias(dados)
    setErro(null)
  }, [])

  const validar = useCallback((): boolean => {
    const erroValidacao = validarSubcategorias(subcategorias)
    if (erroValidacao) {
      setErro(erroValidacao)
      return false
    }
    setErro(null)
    return true
  }, [subcategorias])

  const limpar = useCallback(() => {
    setSubcategorias([])
    setErro(null)
  }, [])

  return {
    subcategorias,
    erro,
    adicionarSubcategoria,
    removerSubcategoria,
    atualizarSubcategoria,
    adicionarItem,
    removerItem,
    atualizarItem,
    moverItem,
    moverSubcategoria,
    alternarAtivoSubcategoria,
    alternarAtivoItem,
    carregar,
    validar,
    limpar,
  }
}
