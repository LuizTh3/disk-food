/**
 * Servico de autenticacao do administrador via Firebase Auth.
 */

import { auth } from './firebase'
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
  User as FirebaseUser,
  Unsubscribe,
} from 'firebase/auth'

setPersistence(auth, browserLocalPersistence).catch(() => {})

export const adminAuthService = {
  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(auth, email, password)
  },

  async logout(): Promise<void> {
    await signOut(auth)
  },

  onAuthStateChanged(callback: (user: FirebaseUser | null) => void): Unsubscribe {
    return onAuthStateChanged(auth, callback)
  },

  async reautenticarESenha(senhaAtual: string, novaSenha: string): Promise<boolean> {
    const user = auth.currentUser
    if (!user || !user.email) return false

    const credential = EmailAuthProvider.credential(user.email, senhaAtual)
    await reauthenticateWithCredential(user, credential)
    await updatePassword(user, novaSenha)
    return true
  },
}
