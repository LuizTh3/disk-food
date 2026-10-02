/**
 * Serviço de usuários — persistência direta no Firestore.
 *
 * O identificador único (uid) é um hash SHA-256 do número de telefone
 * no formato E.164. Isso elimina a necessidade de Firebase Auth / OTP
 * e permite recuperação cross-device apenas informando o mesmo celular.
 */

import { db } from './firebase'
import {
  collection,
  deleteField,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { Usuario, Endereco } from '../types'
import { gerarUidDoTelefone } from '../utils/hash'

const COLECAO = 'usuarios'

export const usuarioService = {
  async loginOuCriarPerfil(
    nome: string,
    telefone: string
  ): Promise<Usuario> {
    const numeroE164 = telefone.startsWith('+')
      ? telefone
      : `+55${telefone.replace(/\D/g, '')}`

    const uid = await gerarUidDoTelefone(numeroE164)
    const ref = doc(db, COLECAO, uid)
    const snap = await getDoc(ref)

    if (snap.exists()) {
      await updateDoc(ref, {
        nome: nome.trim(),
        telefone: numeroE164,
        updatedAt: serverTimestamp(),
      })
    } else {
      await setDoc(ref, {
        uid,
        nome: nome.trim(),
        telefone: numeroE164,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }

    const perfil = await this.buscarPerfil(uid)
    if (!perfil) {
      throw new Error('Não foi possível criar ou recuperar o perfil.')
    }

    return perfil
  },

  async criarOuAtualizarPerfil(
    uid: string,
    dados: { nome: string; telefone: string; endereco?: Endereco }
  ): Promise<void> {
    const ref = doc(db, COLECAO, uid)
    const snap = await getDoc(ref)

    if (snap.exists()) {
      await updateDoc(ref, {
        nome: dados.nome,
        telefone: dados.telefone,
        ...(dados.endereco ? { endereco: dados.endereco } : {}),
        updatedAt: serverTimestamp(),
      })
    } else {
      await setDoc(ref, {
        uid,
        nome: dados.nome,
        telefone: dados.telefone,
        ...(dados.endereco ? { endereco: dados.endereco } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }
  },

  async buscarPerfil(uid: string): Promise<Usuario | null> {
    const ref = doc(db, COLECAO, uid)
    const snap = await getDoc(ref)
    if (!snap.exists()) return null

    const data = snap.data()
    return {
      uid: data.uid,
      nome: data.nome,
      telefone: data.telefone,
      endereco: data.endereco,
      createdAt: data.createdAt?.toDate(),
      updatedAt: data.updatedAt?.toDate(),
    } as Usuario
  },

  async atualizarEndereco(uid: string, endereco: Endereco): Promise<void> {
    const ref = doc(db, COLECAO, uid)
    await updateDoc(ref, {
      endereco,
      updatedAt: serverTimestamp(),
    })
  },

  async resetarEnderecosUsuarios(): Promise<number> {
    const snap = await getDocs(collection(db, COLECAO))
    const atualizacoes = snap.docs.map((usuarioDoc) =>
      updateDoc(usuarioDoc.ref, {
        endereco: deleteField(),
        updatedAt: serverTimestamp(),
      }),
    )

    await Promise.all(atualizacoes)
    return snap.size
  },
}
