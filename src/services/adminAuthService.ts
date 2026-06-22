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
}
