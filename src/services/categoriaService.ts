/**
 * Serviço de CRUD de categorias.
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
} from 'firebase/firestore'
import { Categoria } from '../types'

const COLECAO = 'categorias'

export const categoriaService = {
  async list(): Promise<Categoria[]> {
    const q = query(collection(db, COLECAO), orderBy('ordem', 'asc'))
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Categoria)
  },

  async create(data: Omit<Categoria, 'id'>): Promise<string> {
    const ref = await addDoc(collection(db, COLECAO), data)
    return ref.id
  },

  async update(id: string, data: Omit<Categoria, 'id'>): Promise<void> {
    const ref = doc(db, COLECAO, id)
    await updateDoc(ref, data)
  },

  async delete(id: string): Promise<void> {
    const ref = doc(db, COLECAO, id)
    await deleteDoc(ref)
  },

  subscribe(
    callback: (categorias: Categoria[]) => void,
    onError?: (error: Error) => void
  ) {
    const q = query(collection(db, COLECAO), orderBy('ordem', 'asc'))
    return onSnapshot(
      q,
      (snap) => {
        callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Categoria))
      },
      (err) => {
        console.error('Erro no snapshot de categorias:', err)
        if (onError) onError(err)
      }
    )
  },

  async isOrderTaken(ordem: number, excludeId?: string): Promise<boolean> {
    const q = query(collection(db, COLECAO), where('ordem', '==', ordem))
    const snap = await getDocs(q)
    if (snap.empty) return false
    if (excludeId) {
      return snap.docs.some((d) => d.id !== excludeId)
    }
    return true
  },
}
