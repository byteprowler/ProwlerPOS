import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/auth/AuthShell'
import SignupForm from '@/components/auth/SignupForm'

export const metadata: Metadata = {
  title: 'Create Account — ProwlerPOS',
  description: 'Preview the ProwlerPOS account registration interface (frontend portfolio demonstration).',
  alternates: { canonical: '/signup' },
}

export default function SignupPage() {
  return (
    <AuthShell
      badge="Get Started"
      title="Build your workspace."
      description="Walk through the ProwlerPOS onboarding form with live client-side validation and password composition feedback."
      footer={
        <p>
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-[var(--primary)] hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <SignupForm />
    </AuthShell>
  )
}
