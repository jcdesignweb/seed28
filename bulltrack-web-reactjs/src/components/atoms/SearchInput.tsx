'use client'

import { Search } from 'lucide-react'
import { InputHTMLAttributes, forwardRef } from 'react'

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onSearch?: (value: string) => void
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className = '', ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          ref={ref}
          type="text"
          className={`
            w-full pl-4 pr-12 py-3 rounded-lg
            bg-white border border-neutral-200
            text-neutral-900 placeholder-neutral-400
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
            transition-all
            ${className}
          `}
          {...props}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <Search className="w-5 h-5 text-neutral-400" />
        </div>
      </div>
    )
  }
)

SearchInput.displayName = 'SearchInput'

export default SearchInput
