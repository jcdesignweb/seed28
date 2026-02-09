interface BadgeProps {
  children: React.ReactNode
  variant?: 'success' | 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md'
}

const variantStyles = {
  success: 'bg-green-100 text-green-700 border-green-300',
  primary: 'bg-blue-100 text-blue-700 border-blue-300',
  secondary: 'bg-neutral-100 text-neutral-700 border-neutral-300',
  outline: 'bg-white text-neutral-700 border-neutral-300',
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
}

export default function Badge({ children, variant = 'outline', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full border font-medium
        ${variantStyles[variant]}
        ${sizeStyles[size]}
      `}
    >
      {children}
    </span>
  )
}
