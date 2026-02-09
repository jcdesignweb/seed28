import { Bull } from '@/domain/bull'

export type PelajeFilter = 'negro' | 'colorado'

/**
 * DTO para listar toros (debe coincidir con el backend)
 */
export interface ListBullsDto {
  page?: number
  limit?: number
  search?: string
  origen?: 'propios' | 'catalogo' | 'favoritos'
  paraVaquillona?: boolean
  pelaje?: PelajeFilter
  sortByBullScore?: 'asc' | 'desc'
}

/**
 * Respuesta paginada del backend
 */
export interface ListBullsResponse {
  bulls: Bull[]
  total: number
  page: number
  limit: number
  totalPages: number
}

/**
 * Filtros para la UI (mapea a ListBullsDto)
 */
export interface BullFilters {
  search?: string
  origen?: 'propios' | 'catalogo' | 'favoritos'
  paraVaquillona?: boolean
  pelaje?: 'negro' | 'colorado'
  sortByBullScore?: 'asc' | 'desc'
}
