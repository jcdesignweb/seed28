'use client'

import { ChevronDown } from 'lucide-react'
import { ReactNode, useState } from 'react'

interface AccordionProps {
  title: string
  icon?: ReactNode
  children: ReactNode
  defaultOpen?: boolean
}

export default function Accordion({ title, icon, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="rounded-lg bg-black/3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-black/5 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-3">
          {icon && <div className="text-neutral-600">{icon}</div>}
          <span className="font-medium text-neutral-900">{title}</span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-neutral-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && <div className="px-4 pb-4 pt-2">{children}</div>}
    </div>
  )
}
