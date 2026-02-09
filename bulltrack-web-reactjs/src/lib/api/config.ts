export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
} as const

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
  },
  BULLS: {
    LIST: '/bulls',
    DETAIL: (id: string) => `/bulls/${id}`,
    CREATE: '/bulls',
    UPDATE: (id: string) => `/bulls/${id}`,
    DELETE: (id: string) => `/bulls/${id}`,
  },
  FAVORITES: {
    CREATE: '/favorites',
    DELETE: (id: number) => `/favorites/${id}`,
  },
} as const
