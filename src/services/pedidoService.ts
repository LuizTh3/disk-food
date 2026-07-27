/**
 * Servico de CRUD de pedidos.
 */

import { db } from './firebase'
import {
  collection,
  addDoc,
  doc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  getDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { Pedido, StatusPedido } from '../types'
import { sequencialService } from './sequencialService'

const COLECAO = 'pedidos'

export const pedidoService = {
  async criar(pedido: Omit<Pedido, 'id' | 'createdAt' | 'updatedAt' | 'numeroPedido'>): Promise<string> {
    const numeroPedido = await sequencialService.obterProximoNumero()
    const ref = await addDoc(collection(db, COLECAO), {
      ...pedido,
      numeroPedido,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return ref.id
  },

  async listarPorUsuario(
    usuarioId: string,
    opcoes?: { limite?: number; cursor?: Timestamp }
  ): Promise<Pedido[]> {
    const limitePagina = opcoes?.limite ?? 5

    let q = query(
      collection(db, COLECAO),
      where('usuarioId', '==', usuarioId),
      orderBy('createdAt', 'desc'),
      limit(limitePagina)
    )

    if (opcoes?.cursor) {
      q = query(q, startAfter(opcoes.cursor))
    }

    const snap = await getDocs(q)
    return snap.docs.map((d) => {
      const data = d.data()
      return {
        id: d.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as Pedido
    })
  },

  async buscarUltimoPedido(usuarioId: string): Promise<Pedido | null> {
    const q = query(
      collection(db, COLECAO),
      where('usuarioId', '==', usuarioId),
      orderBy('createdAt', 'desc'),
      limit(1)
    )
    const snap = await getDocs(q)
    if (snap.empty) return null

    const docData = snap.docs[0]
    const data = docData.data()
    return {
      id: docData.id,
      ...data,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as Pedido
  },

  async buscarPorId(pedidoId: string): Promise<Pedido | null> {
    const ref = doc(db, COLECAO, pedidoId)
    const snap = await getDoc(ref)
    if (!snap.exists()) return null

    const data = snap.data()
    return {
      id: snap.id,
      ...data,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    } as Pedido
  },

  listarTodos(callback: (pedidos: Pedido[]) => void) {
    const q = query(collection(db, COLECAO), orderBy('createdAt', 'desc'))
    return onSnapshot(q, (snap) => {
      const pedidos = snap.docs.map((d) => {
        const data = d.data()
        return {
          id: d.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
        } as Pedido
      })
      callback(pedidos)
    })
  },

  async atualizarStatus(
    pedidoId: string,
    status: StatusPedido,
    dados?: {
      taxaEntrega?: number
      freteDefinido?: boolean
      total?: number
      motivoCancelamento?: string
    }
  ): Promise<void> {
    const ref = doc(db, COLECAO, pedidoId)
    const updateData: Record<string, unknown> = {
      status,
      updatedAt: serverTimestamp(),
    }
    if (dados?.taxaEntrega !== undefined) updateData.taxaEntrega = dados.taxaEntrega
    if (dados?.freteDefinido !== undefined) updateData.freteDefinido = dados.freteDefinido
    if (dados?.total !== undefined) updateData.total = dados.total
    if (dados?.motivoCancelamento !== undefined) updateData.motivoCancelamento = dados.motivoCancelamento
    await updateDoc(ref, updateData)
  },

  async atualizarTaxaEntrega(pedidoId: string, taxaEntrega: number): Promise<void> {
    const ref = doc(db, COLECAO, pedidoId)
    const snap = await getDoc(ref)
    if (!snap.exists()) throw new Error('Pedido nao encontrado')

    const data = snap.data()
    if (data.modalidade === 'retirada') return

    const subtotal = data.subtotal as number
    const total = subtotal + taxaEntrega

    await updateDoc(ref, {
      taxaEntrega,
      freteDefinido: true,
      total,
      updatedAt: serverTimestamp(),
    })
  },
}
