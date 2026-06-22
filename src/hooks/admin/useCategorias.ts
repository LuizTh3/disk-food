/**
 * Hook para gerenciar categorias.
 */

import { useState, useEffect, useCallback } from 'react'
import { Categoria } from '../../types'
import { categoriaService } from '../../services/categoriaService'

export const useCategorias = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const unsubscribe = categoriaService.subscribe(
      (dados) => {
        setCategorias(dados)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  const create = useCallback(async (data: Omit<Categoria, 'id'>) => {
    try {
      await categoriaService.create(data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao criar categoria'))
      return false
    }
  }, [])

  const update = useCallback(async (id: string, data: Omit<Categoria, 'id'>) => {
    try {
      await categoriaService.update(id, data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao atualizar categoria'))
      return false
    }
  }, [])

  const remove = useCallback(async (id: string) => {
    try {
      await categoriaService.delete(id)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao excluir categoria'))
      return false
    }
  }, [])

  return { categorias, loading, error, create, update, remove }
}

export default useCategorias
