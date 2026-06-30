import { useEffect, useRef, useState } from 'react'
import { pedidoService } from '../../services/pedidoService'
import { estabelecimentoService } from '../../services/estabelecimentoService'
import { Pedido } from '../../types'
import { tocarPedidoMp3, primeAudio, notificarPedido } from '../../utils/audio'

const BC_CHANNEL = 'diskfood-sound'

export function useAdminPedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(true)
  const prevAguardandoCount = useRef(0)
  const ultimoSomTocado = useRef(0)
  const ultimoNotificado = useRef('')

  useEffect(() => {
    const primeHandler = () => {
      primeAudio()
      document.removeEventListener('click', primeHandler)
      document.removeEventListener('touchstart', primeHandler)
    }
    document.addEventListener('click', primeHandler, { once: true })
    document.addEventListener('touchstart', primeHandler, { once: true })

    const channel = new BroadcastChannel(BC_CHANNEL)

    const unsubscribe = pedidoService.listarTodos((lista) => {
      setPedidos(lista)
      setLoading(false)

      const aguardandoCount = lista.filter((p) => p.status === 'aguardando').length
      if (aguardandoCount > prevAguardandoCount.current && prevAguardandoCount.current > 0) {
        const estabelecimento = estabelecimentoService.getCurrent()
        const somAtivo = estabelecimento?.somAtivo ?? false
        if (!somAtivo) return

        const agora = Date.now()
        if (agora - ultimoSomTocado.current < 2000) return

        ultimoSomTocado.current = agora
        channel.postMessage({ type: 'played', timestamp: agora })

        tocarPedidoMp3()

        const novoPedido = lista
          .filter((p) => p.status === 'aguardando')
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]

        if (novoPedido && novoPedido.id !== ultimoNotificado.current) {
          ultimoNotificado.current = novoPedido.id
          notificarPedido(novoPedido.numeroPedido ?? novoPedido.id.slice(0, 8))
        }
      }
      prevAguardandoCount.current = aguardandoCount
    })

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'played') {
        ultimoSomTocado.current = event.data.timestamp
      }
    }
    channel.addEventListener('message', handleMessage)

    return () => {
      document.removeEventListener('click', primeHandler)
      document.removeEventListener('touchstart', primeHandler)
      unsubscribe()
      channel.close()
    }
  }, [])

  const pedidosAguardando = pedidos.filter((p) => p.status === 'aguardando')

  return { pedidos, pedidosAguardando, loading }
}
