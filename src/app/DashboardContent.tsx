import CompanyList from './CompanyList'
import WorkflowList from './WorkflowList'
import { getCurrentCompanyId } from '@/lib/company'

// This whole component is the "dynamic" part that streams per user
export default async function DashboardContent() {
  const companyId = await getCurrentCompanyId()   // 👈 now INSIDE a Suspense boundary

  return (
    <>
      <CompanyList companyId={companyId} />
      <WorkflowList companyId={companyId} />
    </>
  )
}