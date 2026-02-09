'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authService } from '@/services/auth.service'
import { LoginCredentials } from '@/lib/api/types'

interface AuthState {
  accessToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  hasHydrated: boolean

  // Actions
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
  clearError: () => void
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      isLoading: false,
      error: null,
      accessToken: null,
      hasHydrated: false,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null })

        try {
          const response = await authService.login(credentials)
          const accessToken = response.accessToken || ''

          set({
            accessToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Error al iniciar sesión'

          set({
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          })

          throw error
        }
      },

      logout: async () => {
        set({ isLoading: true })

        try {
          await authService.logout()
        } catch (error) {
          console.error('Logout error:', error)
        } finally {
          set({
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          })

          if (typeof window !== 'undefined') {
            window.location.href = '/login'
          }
        }
      },

      checkAuth: async () => {
        const currentState = get()

        if (!currentState.accessToken) {
          set({ isAuthenticated: false, accessToken: null })
          return
        }

        set({ isLoading: true })

        try {
          set({
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          console.error(error)
          set({
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          })
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),

      onRehydrateStorage: () => (state) => {
        if (state) {
          state.hasHydrated = true
        }
      },
    }
  )
)
