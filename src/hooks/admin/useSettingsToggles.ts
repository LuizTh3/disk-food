import { useState, useEffect, useCallback } from 'react'
import { estabelecimentoService } from '../../services/estabelecimentoService'
import { primeAudio } from '../../utils/audio'

export function useSettingsToggles() {
  const [aberto, setAberto] = useState(true)
  const [somAtivo, setSomAtivo] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = estabelecimentoService.subscribe((data) => {
      if (data) {
        setAberto(data.aberto)
        setSomAtivo(data.somAtivo)
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const alternarAberto = useCallback(async (valor: boolean) => {
    setAberto(valor)
    try {
      await estabelecimentoService.update({ aberto: valor })
    } catch {
      setAberto(!valor)
    }
  }, [])

  const alternarSomAtivo = useCallback(async (valor: boolean) => {
    setSomAtivo(valor)
    if (valor) {
      primeAudio()
    }
    try {
      await estabelecimentoService.update({ somAtivo: valor })
    } catch {
      setSomAtivo(!valor)
    }
  }, [])

  return { aberto, somAtivo, loading, alternarAberto, alternarSomAtivo }
}
