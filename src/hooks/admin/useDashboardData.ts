import { useState, useEffect, useMemo } from 'react'
import { pedidoService } from '../../services/pedidoService'
import { Pedido, StatusPedido } from '../../types'

export interface DashboardData {
  totalPedidos: number
  pedidosFinalizadosMes: number
  rendaMensal: number
  rendaTotal: number
  pedidosPorStatus: { status: string; quantidade: number }[]
  pedidosPorTipo: { tipo: string; quantidade: number; total: number }[]
  itensMaisPedidos: { nome: string; quantidade: number; total: number }[]
  ticketMedio: number
  pedidosPeriodo: Pedido[]
}

function isPedidoConcluido(p: Pedido): boolean {
  if (p.modalidade === 'mesa') return p.status === 'finalizado'
  if (p.modalidade === 'delivery') return p.status === 'entregue'
  return p.status === 'finalizado'
}

export function useDashboardData(dataInicio?: Date, dataFim?: Date) {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = pedidoService.listarTodos((lista) => {
      setPedidos(lista)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const filtered = useMemo(() => {
    if (!dataInicio && !dataFim) return pedidos
    return pedidos.filter((p) => {
      const createdAt = p.createdAt instanceof Date ? p.createdAt : new Date(p.createdAt)
      if (dataInicio && createdAt < dataInicio) return false
      if (dataFim) {
        const fim = new Date(dataFim)
        fim.setHours(23, 59, 59, 999)
        if (createdAt > fim) return false
      }
      return true
    })
  }, [pedidos, dataInicio, dataFim])

  const data: DashboardData = useMemo(() => {
    const agora = new Date()
    const inicioMes = new Date(agora.getFullYear(), agora.getMonth(), 1)

    const pedidosMes = filtered.filter((p) => {
      const d = p.createdAt instanceof Date ? p.createdAt : new Date(p.createdAt)
      return d >= inicioMes && d <= agora
    })

    const concluidos = pedidosMes.filter(isPedidoConcluido)
    const pedidosFinalizadosMes = concluidos.length
    const rendaMensal = concluidos.reduce((acc, p) => acc + (p.total || 0), 0)

    const concluidosTotal = filtered.filter(isPedidoConcluido)
    const rendaTotal = concluidosTotal.reduce((acc, p) => acc + (p.total || 0), 0)

    const statusList: StatusPedido[] = [
      'aguardando', 'em_preparo', 'saiu_para_entrega', 'cancelado',
    ]
    const pedidosPorStatus = [
      { status: 'todos' as const, quantidade: filtered.length },
      ...statusList.map((status) => ({
        status,
        quantidade: filtered.filter((p) => p.status === status).length,
      })),
      {
        status: 'entregue_finalizado',
        quantidade: filtered.filter(
          (p) => p.status === 'entregue' || p.status === 'finalizado'
        ).length,
      },
    ]

    const pedidosPorTipoMap = new Map<string, { quantidade: number; total: number }>()
    for (const p of filtered) {
      if (!pedidosPorTipoMap.has(p.modalidade)) {
        pedidosPorTipoMap.set(p.modalidade, { quantidade: 0, total: 0 })
      }
      const entry = pedidosPorTipoMap.get(p.modalidade)!
      entry.quantidade++
      if (isPedidoConcluido(p)) {
        entry.total += p.total || 0
      }
    }
    const pedidosPorTipo = Array.from(pedidosPorTipoMap.entries()).map(([tipo, dados]) => ({
      tipo,
      ...dados,
    }))

    const itemCount = new Map<string, { quantidade: number; total: number }>()
    for (const p of filtered) {
      for (const item of p.itens || []) {
        const nome = item.nome || item.produtoId
        const existing = itemCount.get(nome)
        if (existing) {
          existing.quantidade += item.quantidade
          existing.total += item.precoTotal
        } else {
          itemCount.set(nome, { quantidade: item.quantidade, total: item.precoTotal })
        }
      }
    }
    const itensMaisPedidos = Array.from(itemCount.entries())
      .map(([nome, dados]) => ({ nome, ...dados }))
      .sort((a, b) => b.quantidade - a.quantidade)
      .slice(0, 10)

    const totalPedidosValor = filtered.filter(isPedidoConcluido)
    const ticketMedio = totalPedidosValor.length > 0
      ? totalPedidosValor.reduce((acc, p) => acc + (p.total || 0), 0) / totalPedidosValor.length
      : 0

    return {
      totalPedidos: filtered.length,
      pedidosFinalizadosMes,
      rendaMensal,
      rendaTotal,
      pedidosPorStatus,
      pedidosPorTipo,
      itensMaisPedidos,
      ticketMedio,
      pedidosPeriodo: filtered,
    }
  }, [filtered])

  return { data, loading }
}
