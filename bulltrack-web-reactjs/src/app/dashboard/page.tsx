'use client'

import Text from '@/components/atoms/Text'
import { ViewMode } from '@/components/molecules/ViewToggle'
import BullCard from '@/components/organisms/BullCard'
import SearchHeader from '@/components/organisms/SearchHeader'
import { useBulls } from '@/hooks/useBulls'
import { useEffect, useState } from 'react'

export default function DashboardPage() {
  const { bulls, fetchBulls, toggleFavorite, setFilters } = useBulls()

  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('list')

  useEffect(() => {
    fetchBulls()
  }, [fetchBulls])

  useEffect(() => {
    setFilters({ search: searchQuery, page: 1 })
  }, [searchQuery, setFilters])

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <section className="flex flex-col gap-6">
          {/* Header */}
          <header className="flex flex-col gap-1">
            <Text variant="caption" color="grey">
              Datos actualizados hace <span>2 min</span>
            </Text>

            <Text variant="h2" color="grey" className="text-neutral-800 mt-[10px]">
              Resultados de la clasificación
            </Text>

            <Text variant="body" color="grey">
              Los resultados est&aacute;n ordenados por Bulltrack Score que reflejan tus objectivos
              de producci&oacute;n
            </Text>
          </header>
        </section>
        <br />
        <SearchHeader
          totalResults={bulls.length}
          onSearch={setSearchQuery}
          onViewChange={setViewMode}
          searchPlaceholder="Busca por caravana, nombre o cabaña"
          rankingCriteria={
            <div className="space-y-2">
              <Text variant="small" color="secondary">
                El ranking se calcula basándose en:
              </Text>
              <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                <li>Genética y pedigree</li>
                <li>Facilidad de parto (CE)</li>
                <li>Peso al nacer y al destete</li>
                <li>Circunferencia escrotal</li>
              </ul>
            </div>
          }
        />

        {/* Grid o Lista de resultados */}
        <div className="mt-6">
          <div
            className={`
              ${
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-4'
                  : 'space-y-3'
              }
            `}
          >
            {bulls.map((bull) => (
              <BullCard
                key={bull.id}
                bull={bull}
                onView={(id) => console.log('Ver', id)}
                onFavoriteToggle={toggleFavorite}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
