import { currentUser } from '@clerk/nextjs/server'
import { prisma } from './prisma'

export async function getCurrentCompanyId() {
  const user = await currentUser()
  if (!user) throw new Error('Not signed in')

  const email = user.primaryEmailAddress?.emailAddress ?? 'user@omniflow.app'

  // Find this user's company, or auto-create one on first login
  let company = await prisma.company.findUnique({ where: { clerkId: user.id } })
  if (!company) {
    company = await prisma.company.create({
      data: { name: email.split('@')[0] + ' Inc', email, clerkId: user.id },
    })
  }
  return company.id
}