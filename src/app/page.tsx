import { Suspense } from 'react'
import { UserButton } from '@clerk/nextjs'
import DashboardContent from './DashboardContent'
import Sidebar from '@/components/Sidebar'
export const dynamic = 'force-dynamic'

const nav = [
  { icon: '⚡', label: 'Dashboard', href: '/', active: true },
  { icon: '🔁', label: 'Workflows', href: '/workflows' },
  { icon: '🤖', label: 'AI Builder', href: '/create' },
  { icon: '📋', label: 'Runs', href: '/runs' },
  { icon: '🔌', label: 'Integrations', href: '/integrations' },
  { icon: '📦', label: 'Templates', href: '/templates' },
  { icon: '💳', label: 'Billing', href: '/billing' },
  { icon: '⚙️', label: 'Settings', href: '/settings' },
]
export default function Home() {
  return (
    <div className="flex min-h-screen bg-grid">
      {/* ===== Left nav rail ===== */}
      <Sidebar />

      {/* ===== Main content ===== */}
     <main className="flex-1 p-6 md:p-10">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gradient">Automation Hub</h1>
            <p className="text-slate-400 mt-1">Connect your apps. Build workflows. Let AI do the rest.</p>
          </div>
          <UserButton afterSignOutUrl="/" />
        </header>

        <Suspense fallback={<div className="glass p-6 mb-6 text-slate-400">Loading workspace…</div>}>
          <DashboardContent />
        </Suspense>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <a href="/create" className="glass p-6 block">
            <div className="text-2xl mb-2">🤖</div>
            <h3 className="font-semibold">AI Builder</h3>
            <p className="text-sm text-slate-400 mt-1">Describe a workflow in plain English.</p>
          </a>
          <div className="glass p-6">
            <div className="text-2xl mb-2">🔌</div>
            <h3 className="font-semibold">Integrations</h3>
            <p className="text-sm text-slate-400 mt-1">Gmail, Slack, Sheets &amp; 50+ apps.</p>
          </div>
          <div className="glass p-6">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold">Analytics</h3>
            <p className="text-sm text-slate-400 mt-1">Track runs and fix errors.</p>
          </div>
        </div>
      </main>
    </div>
  )
}