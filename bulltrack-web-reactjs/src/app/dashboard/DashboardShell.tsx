'use client'

import { AuthGuard } from '@/components/organisms/AuthGuard'
import { DashboardLayout } from '@/components/organisms/DashboardLayout'

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthGuard>
  )
}
