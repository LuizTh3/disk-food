import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Usuario, Endereco } from '../types'

interface UserState {
  usuario: Usuario | null
  isLoggedIn: boolean
  isLoading: boolean

  setUsuario: (usuario: Usuario | null) => void
  login: (usuario: Usuario) => void
  logout: () => void
  atualizarEndereco: (endereco: Endereco) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      usuario: null,
      isLoggedIn: false,
      isLoading: false,

      setUsuario: (usuario) => set({ usuario, isLoggedIn: !!usuario }),

      login: (usuario) => set({ usuario, isLoggedIn: true }),

      logout: () => set({ usuario: null, isLoggedIn: false }),

      atualizarEndereco: (endereco) =>
        set((state) => ({
          usuario: state.usuario
            ? { ...state.usuario, endereco }
            : null,
        })),
    }),
    {
      name: 'diskfood-user',
      partialize: (state) => ({
        usuario: state.usuario,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
)
