'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Loader2, ArrowRight, CheckCircle2 } from 'lucide-react'

interface SignupErrors {
  fullName?: string
  businessName?: string
  email?: string
  password?: string
  confirmPassword?: string
  terms?: string
}

function getPasswordStrength(value: string) {
  let score = 0
  if (value.length >= 8) score += 1
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1
  if (/\d/.test(value)) score += 1
  if (/[^A-Za-z0-9]/.test(value)) score += 1

  if (!value) return { score: 0, label: '', color: 'bg-slate-200' }
  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' }
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' }
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-[var(--primary)]' }
  return { score: 4, label: 'Strong', color: 'bg-emerald-500' }
}

export default function SignupForm() {
  const [fullName, setFullName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<SignupErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [demoNotice, setDemoNotice] = useState(false)

  const strength = useMemo(() => getPasswordStrength(password), [password])

  const validate = () => {
    const next: SignupErrors = {}
    if (!fullName.trim()) next.fullName = 'Please enter your full name.'
    if (!businessName.trim()) next.businessName = 'Please enter your business or restaurant name.'
    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.'
    }
    if (password.length < 8) {
      next.password = 'Password must be at least 8 characters.'
    }
    if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.'
    }
    if (!acceptedTerms) {
      next.terms = 'Please accept the Terms of Use to continue.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDemoNotice(false)
    if (!validate()) return

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setDemoNotice(true)
      // Do not persist or log submitted passwords
      setPassword('')
      setConfirmPassword('')
    }, 550)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight text-[var(--foreground)]">
          Create your account
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Explore the ProwlerPOS onboarding form demonstration.
        </p>
      </div>

      {demoNotice && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 p-4 text-xs sm:text-sm text-[var(--foreground)]"
        >
          <CheckCircle2 size={18} className="text-[var(--primary)] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold">Demonstration complete.</span> No account was created and no password was stored or transmitted to a backend service.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="signup-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Full name
          </label>
          <input
            id="signup-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'signup-name-error' : undefined}
            placeholder="Alex Rivera"
            className={`w-full px-4 py-3 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
              errors.fullName ? 'border-[var(--destructive)]' : 'border-slate-200 focus:border-[var(--primary)]'
            }`}
          />
          {errors.fullName && (
            <p id="signup-name-error" role="alert" className="mt-1 text-xs font-medium text-[var(--destructive)]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="signup-business" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Business name
          </label>
          <input
            id="signup-business"
            name="businessName"
            type="text"
            autoComplete="organization"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? 'signup-business-error' : undefined}
            placeholder="Harbor Bistro"
            className={`w-full px-4 py-3 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
              errors.businessName ? 'border-[var(--destructive)]' : 'border-slate-200 focus:border-[var(--primary)]'
            }`}
          />
          {errors.businessName && (
            <p id="signup-business-error" role="alert" className="mt-1 text-xs font-medium text-[var(--destructive)]">
              {errors.businessName}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="signup-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Email address
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'signup-email-error' : undefined}
          placeholder="you@restaurant.com"
          className={`w-full px-4 py-3 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
            errors.email ? 'border-[var(--destructive)]' : 'border-slate-200 focus:border-[var(--primary)]'
          }`}
        />
        {errors.email && (
          <p id="signup-email-error" role="alert" className="mt-1 text-xs font-medium text-[var(--destructive)]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signup-password" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Password
        </label>
        <div className="relative">
          <input
            id="signup-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'signup-password-error' : undefined}
            placeholder="Minimum 8 characters"
            className={`w-full px-4 pr-12 py-3 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
              errors.password ? 'border-[var(--destructive)]' : 'border-slate-200 focus:border-[var(--primary)]'
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-[var(--foreground)] hover:bg-slate-100 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {password && (
          <div className="mt-2">
            <div className="flex gap-1.5 h-1.5 mb-1">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`flex-1 rounded-full transition-colors ${
                    strength.score >= step ? strength.color : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] font-medium text-slate-500">
              Basic composition check: <span className="font-bold text-[var(--foreground)]">{strength.label}</span>
            </p>
          </div>
        )}
        {errors.password && (
          <p id="signup-password-error" role="alert" className="mt-1 text-xs font-medium text-[var(--destructive)]">
            {errors.password}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signup-confirm" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Confirm password
        </label>
        <div className="relative">
          <input
            id="signup-confirm"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? 'signup-confirm-error' : undefined}
            placeholder="Re-enter your password"
            className={`w-full px-4 pr-12 py-3 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
              errors.confirmPassword ? 'border-[var(--destructive)]' : 'border-slate-200 focus:border-[var(--primary)]'
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={showConfirm ? 'Hide confirmation password' : 'Show confirmation password'}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-[var(--foreground)] hover:bg-slate-100 transition-colors"
          >
            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p id="signup-confirm-error" role="alert" className="mt-1 text-xs font-medium text-[var(--destructive)]">
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            aria-invalid={Boolean(errors.terms)}
            aria-describedby={errors.terms ? 'signup-terms-error' : undefined}
            className="mt-1 w-4 h-4 rounded border-slate-300 accent-[var(--primary)] cursor-pointer shrink-0"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            I agree to the{' '}
            <Link href="/terms" className="font-bold text-[var(--primary)] hover:underline">
              Terms of Use
            </Link>{' '}
            and acknowledge the{' '}
            <Link href="/privacy" className="font-bold text-[var(--primary)] hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.terms && (
          <p id="signup-terms-error" role="alert" className="mt-1 text-xs font-medium text-[var(--destructive)]">
            {errors.terms}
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
            <span>Creating account...</span>
          </>
        ) : (
          <>
            <span>Create Account</span>
            <ArrowRight size={16} className="shrink-0" />
          </>
        )}
      </button>
    </form>
  )
}
