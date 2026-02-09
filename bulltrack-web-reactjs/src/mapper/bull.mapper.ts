// domain/bull.mapper.ts
import { Bull } from '@/domain/bull'

export function mapBullDtoToEntity(dto: Bull): Bull {
  return new Bull(
    dto.id,
    dto.caravana,
    dto.nombre,
    dto.uso,
    dto.origen,
    dto.pelaje,
    dto.raza,
    dto.edadMeses,
    dto.caracteristicaDestacada,
    dto.stats,
    dto.bullScore,
    dto.isFavorite
  )
}
