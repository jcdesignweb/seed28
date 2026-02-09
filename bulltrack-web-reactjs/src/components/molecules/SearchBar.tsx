'use client'

import { useState } from 'react'
import SearchInput from '@/components/atoms/SearchInput'

interface SearchBarProps {
  placeholder?: string
  onSearch: (value: string) => void
  defaultValue?: string
}

export default function SearchBar({
  placeholder = 'Buscar...',
  onSearch,
  defaultValue = '',
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setValue(newValue)
    onSearch(newValue)
  }

  return <SearchInput placeholder={placeholder} value={value} onChange={handleChange} />
}
