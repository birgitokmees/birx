import { Outlet } from 'react-router-dom'
import { AmbientBackground } from './AmbientBackground'
import { Sidebar } from './Sidebar'
import { MobileNav } from './MobileNav'

export function Layout() {
  return (
    <div className="relative flex min-h-screen bg-ink">
      <AmbientBackground />
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="page-shell">
          <MobileNav />
          <Outlet />
        </div>
      </main>
    </div>
  )
}
