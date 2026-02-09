'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

export function Navbar() {
  const { logout } = useAuth()
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const handlerLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="flex h-22 items-center justify-between bg-neutral-900 px-6 border-b border-neutral-800">
      {/* Left */}
      <div className="text-white font-semibold"></div>

      {/* Right */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="h-8 w-8 rounded-full bg-neutral-700 flex items-center justify-center"
        >
          👤
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-32 rounded bg-neutral-800 shadow">
            <button
              onClick={handlerLogout}
              className="w-full px-4 py-2 text-left text-sm hover:bg-neutral-700 text-white"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
