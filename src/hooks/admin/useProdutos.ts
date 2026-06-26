/**
 * Hook para gerenciar produtos.
 */

import { useState, useEffect, useCallback } from 'react'
import { Produto } from '../../types'
import { produtoService } from '../../services/produtoService'

export const useProdutos = (filters?: { categoriaId?: string }) => {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const unsubscribe = produtoService.subscribe(
      (dados) => {
        let filtrados = dados
        if (filters?.categoriaId) {
          filtrados = dados.filter((p) => p.categoriaId === filters.categoriaId)
        }
        setProdutos(filtrados)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [filters?.categoriaId])

  const create = useCallback(async (data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await produtoService.create(data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao criar produto'))
      return false
    }
  }, [])

  const update = useCallback(async (id: string, data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await produtoService.update(id, data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao atualizar produto'))
      return false
    }
  }, [])

  const remove = useCallback(async (id: string) => {
    try {
      await produtoService.delete(id)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao excluir produto'))
      return false
    }
  }, [])

  const reordenar = useCallback(async (updates: { id: string; ordem: number }[]) => {
    try {
      await produtoService.atualizarOrdem(updates)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao reordenar produtos'))
      return false
    }
  }, [])

  return { produtos, loading, error, create, update, remove, reordenar }
}

export default useProdutos
