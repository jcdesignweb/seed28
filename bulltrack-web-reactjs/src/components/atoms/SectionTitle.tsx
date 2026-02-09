interface SectionTitleProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}

export default function SectionTitle({ children, variant = 'primary' }: SectionTitleProps) {
  return (
    <h3
      className={`text-sm font-medium mb-3 ${
        variant === 'primary' ? 'text-white-400' : 'text-neutral-400 uppercase text-xs'
      }`}
    >
      {children}
    </h3>
  )
}
