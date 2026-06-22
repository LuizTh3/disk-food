/**
 * Hook para buscar historico de pedidos do usuario logado.
 */

import { useState, useEffect, useCallback, useRef } from 'react'
import { pedidoService } from '../services/pedidoService'
import { useUserStore } from '../store/userStore'
import { Pedido } from '../types'
import { Timestamp } from 'firebase/firestore'

interface UsePedidosReturn {
  ultimoPedido: Pedido | null
  historico: Pedido[]
  loading: boolean
  error: string | null
  hasMore: boolean
  loadMore: () => void
}

export function usePedidos(): UsePedidosReturn {
  const usuario = useUserStore((state) => state.usuario)
  const [ultimoPedido, setUltimoPedido] = useState<Pedido | null>(null)
  const [historico, setHistorico] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)

  const lastCursorRef = useRef<Timestamp | null>(null)

  const fetchPedidos = useCallback(async (append = false) => {
    if (!usuario) return
    setLoading(true)
    setError(null)

    try {
      const todos = await pedidoService.listarPorUsuario(usuario.uid, {
        limite: 6,
        cursor: append && lastCursorRef.current ? lastCursorRef.current : undefined,
      })

      if (todos.length === 0) {
        if (!append) {
          setUltimoPedido(null)
          setHistorico([])
        }
        setHasMore(false)
        setLoading(false)
        return
      }

      const primeiro = todos[0]
      setUltimoPedido(primeiro)

      setHistorico((prev) => {
        const novosItens = append ? [...prev, ...todos.slice(1)] : todos.slice(1)
        return novosItens
      })

      const ultimoDoc = todos[todos.length - 1]
      if (ultimoDoc) {
        lastCursorRef.current = Timestamp.fromDate(ultimoDoc.createdAt)
      }

      setHasMore(todos.length === 6)
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar pedidos.')
    } finally {
      setLoading(false)
    }
  }, [usuario])

  useEffect(() => {
    if (usuario) {
      lastCursorRef.current = null
      setHasMore(true)
      setHistorico([])
      setUltimoPedido(null)
      fetchPedidos(false)
    }
  }, [usuario])

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchPedidos(true)
    }
  }

  return { ultimoPedido, historico, loading, error, hasMore, loadMore }
}
