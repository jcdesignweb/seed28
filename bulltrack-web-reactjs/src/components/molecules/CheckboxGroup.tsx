'use client'

import Checkbox from '@/components/atoms/Checkbox'

interface CheckboxOption<T extends string = string> {
  key: T
  label: string
  checked: boolean
}

interface CheckboxGroupProps<T extends string = string> {
  options: CheckboxOption<T>[]
  onChange: (key: T) => void
  showCheckIcon?: boolean
}

export default function CheckboxGroup<T extends string = string>({
  options,
  onChange,
  showCheckIcon = false,
}: CheckboxGroupProps<T>) {
  return (
    <>
      {options.map((option) => (
        <Checkbox
          key={option.key}
          label={option.label}
          checked={option.checked}
          onChange={() => onChange(option.key)}
          variant={showCheckIcon ? 'with-check' : 'default'}
        />
      ))}
    </>
  )
}
