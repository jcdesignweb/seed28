// components/atoms/ViewToggleButton.tsx
'use client'

import { LucideIcon } from 'lucide-react'

interface ViewToggleButtonProps {
  icon: LucideIcon
  isActive: boolean
  onClick: () => void
  label?: string
}

export default function ViewToggleButton({
  icon: Icon,
  isActive,
  onClick,
  label,
}: ViewToggleButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`
        p-2.5 rounded-lg transition-all
        ${isActive ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600 hover:bg-neutral-100'}
      `}
    >
      <Icon className="w-5 h-5" />
    </button>
  )
}
