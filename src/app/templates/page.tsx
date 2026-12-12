import { UserButton } from '@clerk/nextjs'
import Sidebar from '@/components/Sidebar'

export default function TemplatesPage() {
  return (
    <div className="flex min-h-screen bg-grid">
      <Sidebar />
      <main className="flex-1 p-10">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gradient">Templates</h1>
          <UserButton afterSignOutUrl="/" />
        </header>
        <div className="glass p-10 text-center">
          <p className="text-slate-400">Start with a pre-built workflow</p>
        </div>
      </main>
    </div>
  )
}