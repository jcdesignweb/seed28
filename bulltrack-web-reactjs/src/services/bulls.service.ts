import { ENDPOINTS } from '@/lib/api/config'
import { ListBullsDto, ListBullsResponse } from '../types/bulls.types'
import { apiClient } from '@/lib/api/client'
import { Bull } from '@/domain/bull'

class BullsService {
  /**
   * Get paginated and filtered list of bulls
   */
  async getBulls(params?: ListBullsDto): Promise<ListBullsResponse> {
    try {
      const queryParams = this.buildQueryParams(params)

      const response = await apiClient.get<{
        bulls: Bull[]
        total: number
      }>(ENDPOINTS.BULLS.LIST, queryParams)

      // Calcular datos de paginación
      const page = params?.page || 1
      const limit = params?.limit || 10
      const totalPages = Math.ceil(response.data.total / limit)

      return {
        bulls: response.data.bulls,
        total: response.data.total,
        page,
        limit,
        totalPages,
      }
    } catch (error) {
      console.error('Get bulls error:', error)
      throw error
    }
  }

  /**
   * Get bull by ID
   */
  async getBullById(id: number): Promise<Bull> {
    try {
      const response = await apiClient.get<Bull>(ENDPOINTS.BULLS.DETAIL(id.toString()))

      return response.data
    } catch (error) {
      console.error(`Get bull ${id} error:`, error)
      throw error
    }
  }

  async toggleFavorite(bull: Bull): Promise<boolean> {
    try {
      if (bull.isFavorite) {
        await apiClient.delete<Bull>(`${ENDPOINTS.FAVORITES.DELETE(bull.id)}`)
      } else {
        await apiClient.post<Bull>(`${ENDPOINTS.FAVORITES.CREATE}`, {
          bullId: bull.id,
        })
      }

      return true
    } catch (error) {
      console.error(`Toggle favorite ${bull.id} error:`, error)
      throw error
    }
  }

  /**
   * Get top percentile description
   */
  getScoreDescription(bullScore: number): string {
    if (bullScore >= 0.9) return 'Top 1% de facilidad de parto'
    if (bullScore >= 0.8) return 'Top 5% de facilidad de parto'
    if (bullScore >= 0.7) return 'Top 10% de facilidad de parto'
    if (bullScore >= 0.6) return 'Top 20% de facilidad de parto'
    return 'Desempeño estándar'
  }

  /**
   * Build query parameters from filters
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private buildQueryParams(params?: ListBullsDto): Record<string, any> {
    if (!params) return {}

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const queryParams: Record<string, any> = {}

    if (params.page !== undefined) queryParams.page = params.page
    if (params.limit !== undefined) queryParams.limit = params.limit
    if (params.search) queryParams.search = params.search
    if (params.origen) queryParams.origen = params.origen
    if (params.paraVaquillona !== undefined) {
      queryParams.paraVaquillona = params.paraVaquillona
    }
    if (params.pelaje) queryParams.pelaje = params.pelaje
    if (params.sortByBullScore) {
      queryParams.sortByBullScore = params.sortByBullScore
    }

    return queryParams
  }

  /**
   * Transform Bull to UI format
   * Útil si necesitas adaptar la data del backend para la UI
   */
  transformToUIFormat(bull: Bull) {
    return {
      ...bull,
      // Calcular edad en años para mostrar
      edadAnios: Math.floor(bull.edadMeses / 12),
      // Formatear edad para display
      edadDisplay: `${bull.edadMeses} meses`,
      // Score description
      scoreDescription: this.getScoreDescription(bull.bullScore),
      // Tags según origen y uso
      tags: this.generateTags(bull),
      // Imagen placeholder (hasta que tengas imágenes reales)
      image: `/bulls/placeholder-${bull.pelaje}.jpg`,
    }
  }

  /**
   * Generate tags for UI
   */
  private generateTags(bull: Bull) {
    const tags: Array<{
      label: string
      variant: 'success' | 'primary' | 'secondary' | 'outline'
    }> = []

    // Tag de origen
    if (bull.origen === 'propios') {
      tags.push({ label: 'Propio', variant: 'success' })
    } else if (bull.origen === 'catalogo') {
      tags.push({ label: 'Catálogo', variant: 'primary' })
    } else if (bull.origen === 'favoritos') {
      tags.push({ label: 'Favorito', variant: 'outline' })
    }

    // Tag de uso
    if (bull.uso.toLowerCase().includes('vaquillona')) {
      tags.push({ label: 'Para vaquillona', variant: 'primary' })
    } else if (bull.uso.toLowerCase().includes('vaca')) {
      tags.push({ label: 'Para vaca', variant: 'outline' })
    }

    return tags
  }
}

export const bullsService = new BullsService()
