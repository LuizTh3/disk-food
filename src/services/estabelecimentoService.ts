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

let ultimoCache: EstabelecimentoAdmin | null = null

export const estabelecimentoService = {
  getCurrent(): EstabelecimentoAdmin | null {
    return ultimoCache
  },

  async get(): Promise<EstabelecimentoAdmin | null> {
    const ref = doc(db, COLECAO, DOC_ID)
    const snap = await getDoc(ref)
    if (!snap.exists()) {
      ultimoCache = null
      return null
    }
    const data = snap.data() as EstabelecimentoAdmin
    ultimoCache = {
      ...data,
      id: snap.id,
      aberto: data.aberto ?? true,
      somAtivo: data.somAtivo ?? false,
    }
    return ultimoCache
  },

  async update(data: Partial<EstabelecimentoAdmin>): Promise<void> {
    const ref = doc(db, COLECAO, DOC_ID)
    const snap = await getDoc(ref)
    if (snap.exists()) {
      await updateDoc(ref, { ...data })
    } else {
      const defaults: EstabelecimentoAdmin = {
        id: DOC_ID,
        nome: '',
        subcategorias: [],
        horarioFuncionamento: '',
        enderecoRetirada: '',
        whatsapp: '',
        aberto: true,
        somAtivo: false,
        ...data,
      }
      await setDoc(ref, defaults)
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
          ultimoCache = null
          callback(null)
        } else {
          const data = snap.data() as EstabelecimentoAdmin
          ultimoCache = {
            ...data,
            id: snap.id,
            aberto: data.aberto ?? true,
            somAtivo: data.somAtivo ?? false,
          }
          callback(ultimoCache)
        }
      },
      (err) => {
        console.error('Erro no snapshot de estabelecimento:', err)
        if (onError) onError(err)
      }
    )
  },
}
