import { SignUp } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <Suspense fallback={<p className="text-gray-400">Loading sign up...</p>}>
        <SignUp signInUrl="/sign-in" />
      </Suspense>
    </div>
  )
}