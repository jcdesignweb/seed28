'use client'

import Toggle from '@/components/atoms/Toggle'

interface ToggleOption<T extends string = string> {
  key: T
  label: string
  checked: boolean
}

interface ToggleGroupProps<T extends string = string> {
  options: ToggleOption<T>[]
  onChange: (key: T) => void
}

function ToggleGroup<T extends string = string>({ options, onChange }: ToggleGroupProps<T>) {
  return (
    <>
      {options.map((option) => (
        <Toggle
          key={option.key}
          label={option.label}
          checked={option.checked}
          onChange={() => onChange(option.key)}
        />
      ))}
    </>
  )
}

export default ToggleGroup
