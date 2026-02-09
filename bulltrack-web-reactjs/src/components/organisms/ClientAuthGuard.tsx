'use client'

import { AuthGuard } from './AuthGuard'

export default function ClientAuthGuard({ children }: { children: React.ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>
}
