/**
 * Hook de autenticação: gerencia estado do usuário logado
 * e sincroniza com Firestore ao inicializar.
 */

import { useEffect } from 'react'
import { useUserStore } from '../store/userStore'
import { usuarioService } from '../services/usuarioService'

export function useAuth() {
  const { usuario, isLoggedIn, isLoading, setUsuario, login, logout } = useUserStore()

  useEffect(() => {
    const init = async () => {
      const stored = useUserStore.getState()
      if (stored.isLoggedIn && stored.usuario?.uid) {
        try {
          const perfil = await usuarioService.buscarPerfil(stored.usuario.uid)
          if (perfil) {
            setUsuario(perfil)
          } else {
            logout()
          }
        } catch {
          logout()
        }
      }
    }
    init()
  }, [setUsuario, logout])

  return { usuario, isLoggedIn, isLoading, login, logout }
}
