/**
 * Serviço de CRUD de produtos.
 */

import { db } from './firebase'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  getDocs,
  where,
  serverTimestamp,
} from 'firebase/firestore'
import { Produto } from '../types'

const COLECAO = 'produtos'

export const produtoService = {
  async list(filters?: { categoriaId?: string; ativo?: boolean }): Promise<Produto[]> {
    let q = query(collection(db, COLECAO), orderBy('createdAt', 'desc'))

    if (filters?.categoriaId) {
      q = query(collection(db, COLECAO), where('categoriaId', '==', filters.categoriaId))
    }

    const snap = await getDocs(q)
    return snap.docs.map((d) => {
      const data = d.data()
      return {
        id: d.id,
        ...data,
        tipo: data.tipo || 'simples',
        temVariacoes: data.tipo === 'variacoes',
        subcategorias: data.subcategorias || [],
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as Produto
    })
  },

  async create(data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const ref = await addDoc(collection(db, COLECAO), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return ref.id
  },

  async update(id: string, data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>): Promise<void> {
    const ref = doc(db, COLECAO, id)
    await updateDoc(ref, {
      ...data,
      updatedAt: serverTimestamp(),
    })
  },

  async delete(id: string): Promise<void> {
    const ref = doc(db, COLECAO, id)
    await deleteDoc(ref)
  },

  subscribe(
    callback: (produtos: Produto[]) => void,
    onError?: (error: Error) => void
  ) {
    const q = query(collection(db, COLECAO), orderBy('createdAt', 'desc'))
    return onSnapshot(
      q,
      (snap) => {
        callback(
          snap.docs.map((d) => {
            const data = d.data()
            return {
              id: d.id,
              ...data,
              tipo: data.tipo || 'simples',
              temVariacoes: data.tipo === 'variacoes',
              subcategorias: data.subcategorias || [],
              createdAt: data.createdAt?.toDate() || new Date(),
              updatedAt: data.updatedAt?.toDate() || new Date(),
            } as Produto
          })
        )
      },
      (err) => {
        console.error('Erro no snapshot de produtos:', err)
        if (onError) onError(err)
      }
    )
  },
}
