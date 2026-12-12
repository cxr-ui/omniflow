import { prisma } from '@/lib/prisma'

export default async function WorkflowList({ companyId }: { companyId: number }) {
  const workflows = await prisma.workflow.findMany({
    where: { companyId },                          // 👈 only THIS user's data
    include: { steps: true },
  })
  return (
    <div className="glass p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-yellow-400">
        ⚡ Active Automations ({workflows.length})
      </h2>
      {workflows.length === 0 ? (
        <p className="text-gray-500">No automations yet. Go to the AI Builder to create one!</p>
      ) : (
        <ul className="space-y-3">
          {workflows.map((wf) => (
            <li key={wf.id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center border border-gray-700">
              <div>
                <p className="font-bold text-white text-lg">{wf.name}</p>
                <p className="text-xs text-gray-400 mt-1">
                  Trigger: {wf.steps[0]?.appName || 'webhook'} ➔ Action: {wf.steps[0]?.action || 'process'}
                </p>
              </div>
              <span className="text-xs bg-green-900 text-green-300 px-3 py-1 rounded-full font-bold">ACTIVE</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}