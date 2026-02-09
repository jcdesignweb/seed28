'use client'

import { create } from 'zustand'
import { bullsService } from '@/services/bulls.service'
import { ListBullsDto } from '@/types/bulls.types'
import { Bull } from '@/domain/bull'
import { mapBullDtoToEntity } from '@/mapper/bull.mapper'

interface BullsState {
  bulls: Bull[]
  currentBull: Bull | null
  total: number
  page: number
  limit: number
  totalPages: number
  isLoading: boolean
  error: string | null

  filters: ListBullsDto

  // Actions
  fetchBulls: (params?: ListBullsDto) => Promise<void>
  fetchBullById: (id: number) => Promise<void>
  toggleFavorite: (id: number, value: boolean) => Promise<void>
  setFilters: (filters: Partial<ListBullsDto>) => void
  clearError: () => void
  clearCurrentBull: () => void
  setPage: (page: number) => void
}

export const useBulls = create<BullsState>((set, get) => ({
  bulls: [],
  currentBull: null,
  filters: {
    page: 1,
    limit: 20,
    sortByBullScore: 'desc',
  },
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  isLoading: false,
  error: null,

  fetchBulls: async () => {
    const { filters } = get()
    set({ isLoading: true, error: null })

    try {
      const response = await bullsService.getBulls(filters)

      set({
        bulls: response.bulls.map(mapBullDtoToEntity),
        total: response.total,
        page: response.page,
        limit: response.limit,
        totalPages: response.totalPages,
        isLoading: false,
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error al cargar los toros'

      set({
        bulls: [],
        total: 0,
        totalPages: 0,
        isLoading: false,
        error: errorMessage,
      })
    }
  },

  fetchBullById: async (id: number) => {
    set({ isLoading: true, error: null })

    try {
      const bull = await bullsService.getBullById(id)

      set({
        currentBull: bull,
        isLoading: false,
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error al cargar el toro'

      set({
        currentBull: null,
        isLoading: false,
        error: errorMessage,
      })
    }
  },

  toggleFavorite: async (id: number) => {
    try {
      const bull = get().bulls.filter((b) => b.id === id)
      await bullsService.toggleFavorite(bull[0])

      await get().fetchBulls()
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error al actualizar favorito'

      set({ error: errorMessage })
    }
  },

  setFilters: (partialFilters: ListBullsDto) => {
    set((state) => ({
      filters: {
        ...state.filters,
        ...partialFilters,
      },
    }))

    // opcional: auto-refetch
    get().fetchBulls()
  },

  setPage: (page: number) => {
    set({ page })
  },

  clearError: () => set({ error: null }),
  clearCurrentBull: () => set({ currentBull: null }),
}))
