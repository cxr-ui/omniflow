import { UserButton } from '@clerk/nextjs'
import Sidebar from '@/components/Sidebar'

export default function BillingPage() {
  return (
    <div className="flex min-h-screen bg-grid">
      <Sidebar />
      <main className="flex-1 p-10">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gradient">Billing</h1>
          <UserButton afterSignOutUrl="/" />
        </header>
        <div className="glass p-10 text-center">
          <p className="text-slate-400">You're on the Free plan. Upgrade to pro for $19/month.</p>
        </div>
      </main>
    </div>
  )
}