'use client'

import SectionTitle from '@/components/atoms/SectionTitle'

interface FilterGroupProps {
  title: string
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export default function FilterGroup({ title, variant = 'primary', children }: FilterGroupProps) {
  return (
    <div>
      <SectionTitle variant={variant}>{title}</SectionTitle>
      <div className="space-y-2">{children}</div>
    </div>
  )
}
