'use client'

import { Check } from 'lucide-react'

interface CheckboxProps {
  checked: boolean
  onChange: () => void
  label: string
  variant?: 'default' | 'with-check'
}

export default function Checkbox({ checked, onChange, label, variant = 'default' }: CheckboxProps) {
  return (
    <button
      onClick={onChange}
      className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all border-green-500 bg-green-500/10 ${
        checked ? 'border-green-500' : 'border-neutral-700'
      }`}
    >
      <span className="text-white text-sm">{label}</span>
      <div
        className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
          checked ? 'bg-green-500' : 'border border-neutral-700'
        }`}
      >
        {checked && variant === 'with-check' && <Check className="w-4 h-4 text-white" />}
      </div>
    </button>
  )
}
