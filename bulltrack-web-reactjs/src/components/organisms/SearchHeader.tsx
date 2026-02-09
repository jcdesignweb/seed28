'use client'

import { useState } from 'react'
import SearchBar from '@/components/molecules/SearchBar'
import ResultsCount from '@/components/molecules/ResultsCount'
import ViewToggle, { ViewMode } from '@/components/molecules/ViewToggle'
import Accordion from '@/components/atoms/Accordion'
import { Info } from 'lucide-react'

interface SearchHeaderProps {
  totalResults: number
  onSearch: (query: string) => void
  onViewChange: (view: ViewMode) => void
  searchPlaceholder?: string
  rankingCriteria?: React.ReactNode
}

export default function SearchHeader({
  totalResults,
  onSearch,
  onViewChange,
  searchPlaceholder = 'Busca por caravana, nombre o cabaña',
  rankingCriteria,
}: SearchHeaderProps) {
  const [view, setView] = useState<ViewMode>('list')

  const handleViewChange = (newView: ViewMode) => {
    setView(newView)
    onViewChange(newView)
  }

  return (
    <div className="space-y-4">
      {/* Accordion de Criterios del ranking */}
      {rankingCriteria && (
        <Accordion title="Criterios del ranking" icon={<Info className="w-5 h-5" />}>
          {rankingCriteria}
        </Accordion>
      )}

      {/* Barra de búsqueda y controles */}
      <div className="bg-neutral-50 rounded-lg p-4">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          {/* Buscador */}
          <div className="w-full lg:w-1/2">
            <SearchBar placeholder={searchPlaceholder} onSearch={onSearch} />
          </div>

          {/* Resultados y toggle */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center w-full justify-between">
              <ResultsCount count={totalResults} />
              <ViewToggle view={view} onViewChange={handleViewChange} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
