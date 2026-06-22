/**
 * Hook de gerenciamento de pedidos para o painel administrativo.
 *
 * Escuta em tempo real todos os pedidos do Firestore e notifica
 * com som quando novos pedidos "Aguardando" chegam.
 */

import { useEffect, useRef, useState } from 'react'
import { pedidoService } from '../../services/pedidoService'
import { Pedido } from '../../types'

export function useAdminPedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(true)
  const prevAguardandoCount = useRef(0)

  useEffect(() => {
    setLoading(true)
    const unsubscribe = pedidoService.listarTodos((lista) => {
      setPedidos(lista)
      setLoading(false)

      const aguardandoCount = lista.filter((p) => p.status === 'aguardando').length
      if (aguardandoCount > prevAguardandoCount.current && prevAguardandoCount.current > 0) {
        // Novo pedido chegou — tocar som
        try {
          const audio = new Audio('/songs/pedido.mp3')
          audio.play().catch(() => {})
        } catch {
          // Som bloqueado pelo navegador — ignorar silenciosamente
        }
      }
      prevAguardandoCount.current = aguardandoCount
    })

    return () => unsubscribe()
  }, [])

  const pedidosAguardando = pedidos.filter((p) => p.status === 'aguardando')

  return { pedidos, pedidosAguardando, loading }
}
