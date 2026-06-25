import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Usuario, Endereco } from '../types'
import { useCartStore } from './cartStore'

interface UserState {
  usuario: Usuario | null
  isLoggedIn: boolean
  isLoading: boolean

  setUsuario: (usuario: Usuario | null) => void
  login: (usuario: Usuario) => void
  logout: () => void
  atualizarEndereco: (endereco: Endereco) => void
  atualizarNome: (nome: string) => void
  atualizarContato: (telefone: string) => void
  atualizarPerfil: (dados: Partial<Pick<Usuario, 'nome' | 'telefone' | 'endereco'>>) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      usuario: null,
      isLoggedIn: false,
      isLoading: false,

      setUsuario: (usuario) => set({ usuario, isLoggedIn: !!usuario }),

      login: (usuario) => set({ usuario, isLoggedIn: true }),

      logout: () => {
        useCartStore.getState().limpar()
        set({ usuario: null, isLoggedIn: false })
      },

      atualizarEndereco: (endereco) =>
        set((state) => ({
          usuario: state.usuario
            ? { ...state.usuario, endereco }
            : null,
        })),

      atualizarNome: (nome) =>
        set((state) => ({
          usuario: state.usuario
            ? { ...state.usuario, nome }
            : null,
        })),

      atualizarContato: (telefone) =>
        set((state) => ({
          usuario: state.usuario
            ? { ...state.usuario, telefone }
            : null,
        })),

      atualizarPerfil: (dados) =>
        set((state) => ({
          usuario: state.usuario
            ? { ...state.usuario, ...dados, updatedAt: new Date() }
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
