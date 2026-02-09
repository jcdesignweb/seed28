/**
 * Estadísticas del toro
 */
export interface BullStats {
  crecimiento: number
  facilidad_parto: number
  reproduccion: number
  moderacion: number
  carcasa: number
}

export interface BullTag {
  label: string
  variant?: 'success' | 'primary' | 'secondary' | 'outline'
}

export class Bull {
  constructor(
    public readonly id: number,
    public readonly caravana: string,
    public readonly nombre: string,
    public readonly uso: string,
    public readonly origen: 'propios' | 'catalogo' | 'favoritos',
    public readonly pelaje: 'negro' | 'colorado',
    public readonly raza: string,
    public readonly edadMeses: number,
    public readonly caracteristicaDestacada: string,
    public readonly stats: BullStats,
    public readonly bullScore: number,
    public readonly isFavorite: boolean
  ) {}

  /**
   * Verificar si es apto para vaquillonas
   */
  isAptoParaVaquillonas(): boolean {
    return this.uso.toLowerCase().includes('vaquillona')
  }

  /**
   * Obtener nivel de performance basado en bullScore
   */
  getPerformanceLevel(): 'elite' | 'alto' | 'medio' | 'estandar' {
    if (this.bullScore >= 0.9) return 'elite'
    if (this.bullScore >= 0.75) return 'alto'
    if (this.bullScore >= 0.6) return 'medio'
    return 'estandar'
  }

  /**
   * Verificar si está en el top percentil
   */
  isTopPerformer(): boolean {
    return this.bullScore >= 0.9
  }

  getTags(): BullTag[] {
    const tags: BullTag[] = []

    // Tag de origen
    switch (this.origen) {
      case 'propios':
        tags.push({ label: 'Propio', variant: 'success' })
        break
      case 'catalogo':
        tags.push({ label: 'Catálogo', variant: 'primary' })
        break
    }

    // Tag de uso
    if (this.isAptoParaVaquillonas()) {
      tags.push({ label: 'Para vaquillona', variant: 'primary' })
    } else if (this.uso.toLowerCase().includes('vaca')) {
      tags.push({ label: 'Para vaca', variant: 'outline' })
    }

    // Tag de performance (opcional)
    if (this.isTopPerformer()) {
      tags.push({ label: '⭐ Elite', variant: 'success' })
    }

    // Tag de característica destacada (si existe)
    if (this.caracteristicaDestacada && this.caracteristicaDestacada.trim() !== '') {
      tags.push({
        label: this.caracteristicaDestacada,
        variant: 'secondary',
      })
    }

    return tags
  }
}
