import { SignIn } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <Suspense fallback={<p className="text-gray-400">Loading sign in...</p>}>
        <SignIn signUpUrl="/sign-up" />
      </Suspense>
    </div>
  )
}