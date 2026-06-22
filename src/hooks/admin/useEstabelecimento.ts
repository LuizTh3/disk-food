/**
 * Hook para gerenciar dados do estabelecimento.
 */

import { useState, useEffect, useCallback } from 'react'
import { EstabelecimentoAdmin } from '../../types'
import { estabelecimentoService } from '../../services/estabelecimentoService'

export const useEstabelecimento = () => {
  const [data, setData] = useState<EstabelecimentoAdmin | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const unsubscribe = estabelecimentoService.subscribe(
      (dados) => {
        setData(dados)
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

  const save = useCallback(async (dados: Omit<EstabelecimentoAdmin, 'id'>) => {
    try {
      await estabelecimentoService.update(dados)
      return true
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Erro ao salvar'))
      return false
    }
  }, [])

  return { data, loading, error, save }
}

export default useEstabelecimento
