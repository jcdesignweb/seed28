import { Eye, Heart } from 'lucide-react'
import IconButton from '@/components/atoms/IconButton'

interface BullActionsProps {
  onView?: () => void
  onFavorite?: () => void
  isFavorite?: boolean
}

export default function BullActions({ onView, onFavorite, isFavorite = false }: BullActionsProps) {
  return (
    <div className="flex flex-col gap-2">
      <IconButton icon={Eye} onClick={onView} label="Ver detalles" />
      <IconButton
        icon={Heart}
        onClick={onFavorite}
        variant={isFavorite ? 'danger' : 'default'}
        label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      />
    </div>
  )
}
