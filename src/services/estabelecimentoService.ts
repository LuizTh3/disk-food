/**
 * Serviço de CRUD do estabelecimento (documento singleton `config`).
 */

import { db } from './firebase'
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
} from 'firebase/firestore'
import { EstabelecimentoAdmin } from '../types'

const DOC_ID = 'config'
const COLECAO = 'estabelecimento'

export const estabelecimentoService = {
  async get(): Promise<EstabelecimentoAdmin | null> {
    const ref = doc(db, COLECAO, DOC_ID)
    const snap = await getDoc(ref)
    if (!snap.exists()) return null
    return { id: snap.id, ...snap.data() } as EstabelecimentoAdmin
  },

  async update(data: Omit<EstabelecimentoAdmin, 'id'>): Promise<void> {
    const ref = doc(db, COLECAO, DOC_ID)
    const snap = await getDoc(ref)
    if (snap.exists()) {
      await updateDoc(ref, { ...data })
    } else {
      await setDoc(ref, { ...data })
    }
  },

  subscribe(
    callback: (data: EstabelecimentoAdmin | null) => void,
    onError?: (error: Error) => void
  ) {
    const ref = doc(db, COLECAO, DOC_ID)
    return onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          callback(null)
        } else {
          callback({ id: snap.id, ...snap.data() } as EstabelecimentoAdmin)
        }
      },
      (err) => {
        console.error('Erro no snapshot de estabelecimento:', err)
        if (onError) onError(err)
      }
    )
  },
}
