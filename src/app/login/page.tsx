import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/auth/AuthShell'
import LoginForm from '@/components/auth/LoginForm'

export const metadata: Metadata = {
  title: 'Sign In — ProwlerPOS',
  description: 'Preview the ProwlerPOS sign-in interface (frontend portfolio demonstration).',
  alternates: { canonical: '/login' },
}

export default function LoginPage() {
  return (
    <AuthShell
      badge="Account Access"
      title="Welcome back."
      description="Sign in to preview how ProwlerPOS organizes point-of-sale access for restaurants, cafés, and retail teams."
      footer={
        <p>
          New to ProwlerPOS?{' '}
          <Link href="/signup" className="font-bold text-[var(--primary)] hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
