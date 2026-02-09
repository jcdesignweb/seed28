'use client'

import LoginForm from '@/components/organisms/LoginForm'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

import { useEffect } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const { login, isAuthenticated, isLoading, error, clearError } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const handleLogin = async (email: string, password: string) => {
    try {
      clearError()
      await login({ email, password })
      router.push('/dashboard')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950">
      <div className="w-full max-w-sm rounded-xl bg-neutral-900 p-6 shadow">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-green-500 flex items-center justify-center text-xl font-bold">
            B
          </div>
          <h1 className="text-xl font-semibold text-white">Bulltrack</h1>
          <p className="text-sm text-neutral-400">Iniciá sesión para continuar</p>
        </div>

        <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

        {error && (
          <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}
