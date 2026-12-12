import { prisma } from '@/lib/prisma'

export default async function CompanyList({ companyId }: { companyId: number }) {
  const company = await prisma.company.findUnique({ where: { id: companyId } })
  if (!company) return null
  return (
    <div className="glass p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-green-400">Your Company</h2>
      <div className="bg-gray-800 p-3 rounded flex justify-between items-center">
        <span className="font-bold text-white">{company.name}</span>
        <span className="text-gray-400 text-sm">{company.email}</span>
      </div>
    </div>
  )
}