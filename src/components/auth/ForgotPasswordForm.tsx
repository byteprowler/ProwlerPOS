'use client'

import { useState } from 'react'
import { Loader2, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [demoNotice, setDemoNotice] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDemoNotice(false)
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter your email address.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setDemoNotice(true)
    }, 500)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-xl font-black tracking-tight text-[var(--foreground)]">
          Reset your password
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Enter the email associated with your account to preview recovery feedback.
        </p>
      </div>

      {demoNotice && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 p-4 text-xs sm:text-sm text-[var(--foreground)]"
        >
          <CheckCircle2 size={18} className="text-[var(--primary)] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold">Demonstration response.</span> No email backend is connected, so no recovery email was actually sent.
          </p>
        </div>
      )}

      <div>
        <label
          htmlFor="recovery-email"
          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
        >
          Email address
        </label>
        <input
          id="recovery-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'recovery-email-error' : undefined}
          placeholder="you@restaurant.com"
          className={`w-full px-4 py-3.5 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
            error
              ? 'border-[var(--destructive)] focus:outline-[var(--destructive)]'
              : 'border-slate-200 focus:border-[var(--primary)]'
          }`}
        />
        {error && (
          <p id="recovery-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--destructive)]">
            {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-70 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-[var(--primary)]/25 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin shrink-0" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <span>Continue</span>
            <ArrowRight size={16} className="shrink-0" />
          </>
        )}
      </button>
    </form>
  )
}
