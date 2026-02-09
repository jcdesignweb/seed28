// services/auth/auth.service.ts

import { apiClient } from '@/lib/api/client'
import { LoginCredentials, LoginResponse } from '../lib/api/types'
import { ENDPOINTS } from '@/lib/api/config'

class AuthService {
  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, credentials)

      if (response.success && response.data.accessToken) {
        // Store token
        //apiClient.setToken(response.data.accessToken)

        // Store refresh token if provided
        if (response.data.refreshToken) {
          this.setRefreshToken(response.data.refreshToken)
        }
      }

      return {
        accessToken: response.data.accessToken,
      }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post(ENDPOINTS.AUTH.LOGOUT)
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Always clear local data
      this.clearAuthData()
    }
  }

  /**
   * Refresh access token
   */
  async refreshToken() {
    // missing
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false
    return !!localStorage.getItem('accessToken')
  }

  /**
   * Get refresh token
   */
  private getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('refreshToken')
  }

  /**
   * Store refresh token
   */
  private setRefreshToken(token: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem('refreshToken', token)
  }

  /**
   * Clear all authentication data
   */
  private clearAuthData(): void {
    if (typeof window === 'undefined') return

    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  }
}

export const authService = new AuthService()
