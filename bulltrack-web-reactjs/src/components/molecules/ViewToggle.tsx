'use client'

import { List, Grid3x3 } from 'lucide-react'
import ViewToggleButton from '@/components/atoms/ViewToggleButton'

export type ViewMode = 'list' | 'grid'

interface ViewToggleProps {
  view: ViewMode
  onViewChange: (view: ViewMode) => void
}

export default function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-2">
      <ViewToggleButton
        icon={List}
        isActive={view === 'list'}
        onClick={() => onViewChange('list')}
        label="Vista de lista"
      />
      <ViewToggleButton
        icon={Grid3x3}
        isActive={view === 'grid'}
        onClick={() => onViewChange('grid')}
        label="Vista de cuadrícula"
      />
    </div>
  )
}
