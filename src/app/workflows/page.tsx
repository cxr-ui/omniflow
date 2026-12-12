import { Suspense } from 'react'
import { UserButton } from '@clerk/nextjs'
import Sidebar from '@/components/Sidebar'
import { prisma } from '@/lib/prisma'
import { getCurrentCompanyId } from '@/lib/company'

// This component fetches user data INSIDE Suspense (the Next.js 16 way)
async function WorkflowsContent() {
  const companyId = await getCurrentCompanyId()
  const workflows = await prisma.workflow.findMany({
    where: { companyId },
    include: { steps: true },
    orderBy: { createdAt: 'desc' },
  })

  if (workflows.length === 0) {
    return (
      <div className="glass p-10 text-center">
        <p className="text-slate-400 mb-4">No workflows yet. Let AI build one for you.</p>
        <a href="/create" className="inline-block px-5 py-2.5 bg-gradient-to-r from-blue-600 to-violet-600 rounded-xl text-sm font-semibold">
          🤖 Create with AI
        </a>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {workflows.map((wf) => (
        <div key={wf.id} className="glass p-5 flex items-center justify-between">
          <div>
            <p className="font-semibold text-white">{wf.name}</p>
            <p className="text-xs text-slate-400 mt-1">
              {wf.steps.map((s) => s.appName).join(' → ')}
            </p>
          </div>
          <span className="text-xs bg-green-900/50 text-green-300 px-3 py-1 rounded-full border border-green-500/30">
            ACTIVE
          </span>
        </div>
      ))}
    </div>
  )
}

export default function WorkflowsPage() {
  return (
    <div className="flex min-h-screen bg-grid">
      <Sidebar />
      <main className="flex-1 p-10">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gradient">Workflows</h1>
          <UserButton afterSignOutUrl="/" />
        </header>
        <Suspense fallback={<div className="glass p-6 text-slate-400">Loading workflows...</div>}>
          <WorkflowsContent />
        </Suspense>
      </main>
    </div>
  )
}