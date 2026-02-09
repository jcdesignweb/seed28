import DashboardFilters from './DashboardFilters'

export function Sidebar() {
  return (
    <aside className="w-[300px] bg-neutral-900 text-white pl-[25px]">
      <div className="flex h-full flex-col gap-6 py-4 text-sm">
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '5px 0 0 20px' }}>
          <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center font-bold">
            <span style={{ color: 'black' }}>B</span>
          </div>
          <span style={{ marginLeft: '10px', fontSize: '18px', fontWeight: 'bold' }}>
            Bulltrack
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 w-full px-2">
          <DashboardFilters />
        </div>
      </div>
    </aside>
  )
}
