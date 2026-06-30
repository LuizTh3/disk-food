import { useEffect, useState } from 'react'
import { pedidoService } from '../../services/pedidoService'
import { Pedido } from '../../types'

export function useAdminPedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = pedidoService.listarTodos((lista) => {
      setPedidos(lista)
      setLoading(false)
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const pedidosAguardando = pedidos.filter((p) => p.status === 'aguardando')

  return { pedidos, pedidosAguardando, loading }
}
