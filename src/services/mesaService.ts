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
  serverTimestamp,
} from 'firebase/firestore'
import { Mesa } from '../types'

const COLECAO = 'mesas'

function converter(doc: { id: string; data: () => Record<string, unknown> }): Mesa {
  const data = doc.data()
  return {
    id: doc.id,
    identificador: data.identificador as string,
    ordem: data.ordem as number,
    createdAt: (data.createdAt as { toDate: () => Date })?.toDate() || new Date(),
    updatedAt: (data.updatedAt as { toDate: () => Date })?.toDate() || new Date(),
  } as Mesa
}

export const mesaService = {
  async list(): Promise<Mesa[]> {
    const q = query(collection(db, COLECAO), orderBy('ordem', 'asc'))
    const snap = await getDocs(q)
    return snap.docs.map(converter)
  },

  async create(data: Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const ref = await addDoc(collection(db, COLECAO), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return ref.id
  },

  async update(id: string, data: Partial<Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>>): Promise<void> {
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
    callback: (mesas: Mesa[]) => void,
    onError?: (error: Error) => void
  ) {
    const q = query(collection(db, COLECAO), orderBy('ordem', 'asc'))
    return onSnapshot(
      q,
      (snap) => {
        callback(snap.docs.map(converter))
      },
      (err) => {
        console.error('Erro no snapshot de mesas:', err)
        if (onError) onError(err)
      }
    )
  },
}
