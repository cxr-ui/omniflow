import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateWorkflow } from '@/lib/ai'
import { getCurrentCompanyId } from '@/lib/company'
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { prompt } = await request.json()
  const companyId = await getCurrentCompanyId()   // 👈 the user's OWN company
  const wf = await generateWorkflow(prompt)
  
  // The "Muscle" - Actually doing the work
await resend.emails.send({
  from: 'OmniFlow <onboarding@resend.dev>', // You will change this later to your domain
  to: ['cletusxavier71@gmail.com'], // For testing, send it to yourself
  subject: 'Test: New Lead Captured!',
  html: '<strong>A new workflow was just built by AI!</strong>',
});

  await prisma.workflow.create({
    data: {
      name: wf.name,
      companyId,                                   // 👈 no more hardcoded 1
      steps: {
        create: wf.steps.map((s: any) => ({
          appName: s.app,
          action: s.action,
          config: JSON.stringify({ trigger: wf.trigger }),
        })),
      },
    },
  })

  return NextResponse.json({ success: true, workflow: wf })
}