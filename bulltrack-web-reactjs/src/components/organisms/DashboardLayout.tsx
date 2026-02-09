import { Navbar } from '@/components/organisms/Navbar'
import { Sidebar } from '@/components/organisms/Sidebar'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex flex-1 flex-col bg-neutral-900">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 bg-neutral-50 rounded-t-4xl">{children}</main>
      </div>
    </div>
  )
}
