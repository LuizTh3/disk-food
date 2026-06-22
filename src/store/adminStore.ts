import { create } from 'zustand'
import { User as FirebaseUser } from 'firebase/auth'

interface AdminState {
  adminUser: FirebaseUser | null
  isAuthenticated: boolean
  isLoading: boolean

  setAdminUser: (user: FirebaseUser | null) => void
  login: (user: FirebaseUser) => void
  logout: () => void
  setLoading: (loading: boolean) => void
}

export const useAdminStore = create<AdminState>((set) => ({
  adminUser: null,
  isAuthenticated: false,
  isLoading: true,

  setAdminUser: (user) =>
    set({ adminUser: user, isAuthenticated: !!user, isLoading: false }),

  login: (user) =>
    set({ adminUser: user, isAuthenticated: true, isLoading: false }),

  logout: () =>
    set({ adminUser: null, isAuthenticated: false, isLoading: false }),

  setLoading: (loading) => set({ isLoading: loading }),
}))
