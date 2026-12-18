import type { Metadata } from 'next'
import Link from 'next/link'
import AuthShell from '@/components/auth/AuthShell'
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm'

export const metadata: Metadata = {
  title: 'Forgot Password — ProwlerPOS',
  description: 'Preview the ProwlerPOS password recovery interface (frontend portfolio demonstration).',
  alternates: { canonical: '/forgot-password' },
}

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      badge="Password Recovery"
      title="Locked out?"
      description="Preview the password recovery request flow. Because this is a portfolio demo, no recovery emails are sent."
      footer={
        <p>
          Remembered your password?{' '}
          <Link href="/login" className="font-bold text-[var(--primary)] hover:underline">
            Return to sign in
          </Link>
        </p>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  )
}
