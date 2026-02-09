interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  color?: 'green' | 'blue' | 'yellow'
}

const colorStyles = {
  green: 'bg-green-500',
  blue: 'bg-blue-500',
  yellow: 'bg-yellow-500',
}

export default function ProgressBar({
  value,
  max = 1,
  label,
  showValue = true,
  color = 'green',
}: ProgressBarProps) {
  const percentage = (value / max) * 100

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-neutral-600">{label}</span>
          {showValue && <span className="text-sm font-bold text-neutral-900">{value}</span>}
        </div>
      )}
      <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorStyles[color]} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
