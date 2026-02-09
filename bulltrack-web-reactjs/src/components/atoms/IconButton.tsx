import { LucideIcon } from 'lucide-react'

interface IconButtonProps {
  icon: LucideIcon
  onClick?: () => void
  variant?: 'default' | 'danger'
  label?: string
}

export default function IconButton({
  icon: Icon,
  onClick,
  variant = 'default',
  label,
}: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`
        p-2.5 rounded-lg transition-all
        ${
          variant === 'danger'
            ? 'bg-neutral-900 text-red-500 hover:bg-red-500 hover:text-white'
            : 'bg-neutral-900 text-white hover:bg-neutral-800'
        }
      `}
    >
      <Icon className="w-5 h-5" />
    </button>
  )
}
