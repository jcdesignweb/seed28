'use client'

import { useState } from 'react'
import BullImage from '@/components/molecules/BullImage'
import BullInfo from '@/components/molecules/BullInfo'
import BullScore from '@/components/molecules/BullScore'
import BullActions from '@/components/molecules/BullActions'
import RadarChart from '@/components/atoms/RadarChart'
import Text from '../atoms/Text'
import { Bull } from '@/domain/bull'

interface BullCardProps {
  bull: Bull
  onView?: (id: number) => void
  onFavoriteToggle?: (id: number, value: boolean) => void
  initialIsFavorite?: boolean
}

export default function BullCard({
  bull,
  onView,
  onFavoriteToggle,
  initialIsFavorite = false,
}: BullCardProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite)
  const handleFavorite = () => {
    const newState = !isFavorite
    setIsFavorite(newState)

    onFavoriteToggle?.(bull.id, newState)
  }

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-4 hover:shadow-lg transition-shadow py-8">
      <div className="flex items-start gap-4">
        {/* Checkbox (opcional) */}
        <div className="pt-2 self-center">
          <input
            type="checkbox"
            className="w-5 h-5 rounded border-neutral-300 text-green-600 focus:ring-green-500"
          />
        </div>

        {/* Ranking */}
        <div className="flex-shrink-0 self-center">
          <Text variant="h2" color="grey">
            #{bull.id}
          </Text>
        </div>

        {/* Imagen */}
        <div className="flex-shrink-0 self-center">
          <BullImage src={'bull.image'} alt={bull.nombre} size="md" />
        </div>

        {/* Info del toro */}
        <div className="flex-1 min-w-0  self-center">
          <BullInfo
            name={bull.nombre}
            breed={bull.raza}
            age={bull.edadMeses}
            tags={bull.getTags()}
          />
        </div>

        {/* Separador vertical */}
        <div className="h-24 w-px bg-neutral-200 flex-shrink-0" />

        {/* Score */}
        <div className="flex-1 min-w-[200px]">
          <BullScore score={bull.bullScore} description={bull.caracteristicaDestacada} />
        </div>

        {/* Radar Chart */}
        <div className="flex-shrink-0">
          <RadarChart size={80} color="#10b981" />
        </div>

        {/* Separador vertical */}
        <div className="h-24 w-px bg-neutral-200 flex-shrink-0" />

        {/* Acciones */}
        <div className="flex-shrink-0">
          <BullActions
            onView={() => onView?.(bull.id)}
            onFavorite={handleFavorite}
            isFavorite={bull.isFavorite}
          />
        </div>
      </div>
    </div>
  )
}
