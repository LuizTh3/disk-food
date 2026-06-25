import { useState, useEffect, useCallback } from 'react'
import { Mesa } from '../types'
import { mesaService } from '../services/mesaService'

export const useMesas = () => {
  const [mesas, setMesas] = useState<Mesa[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const unsubscribe = mesaService.subscribe(
      (dados) => {
        setMesas(dados)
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

  const create = useCallback(async (data: Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await mesaService.create(data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao criar mesa'))
      return false
    }
  }, [])

  const update = useCallback(async (id: string, data: Partial<Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>>) => {
    try {
      await mesaService.update(id, data)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao atualizar mesa'))
      return false
    }
  }, [])

  const remove = useCallback(async (id: string) => {
    try {
      await mesaService.delete(id)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao excluir mesa'))
      return false
    }
  }, [])

  return { mesas, loading, error, create, update, remove }
}
