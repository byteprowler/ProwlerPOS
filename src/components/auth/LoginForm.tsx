'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Loader2, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [submitting, setSubmitting] = useState(false)
  const [demoNotice, setDemoNotice] = useState(false)

  const validate = () => {
    const next: { email?: string; password?: string } = {}
    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!password) {
      next.password = 'Please enter your password.'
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
    }, 550)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-xl font-black tracking-tight text-[var(--foreground)]">
          Sign in to your account
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Enter your credentials to preview the sign-in flow.
        </p>
      </div>

      {demoNotice && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 p-4 text-xs sm:text-sm text-[var(--foreground)]"
        >
          <CheckCircle2 size={18} className="text-[var(--primary)] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold">Demonstration complete.</span> No real authentication backend is connected, so no session was created and your password was not stored.
          </p>
        </div>
      )}

      {/* Email */}
      <div>
        <label
          htmlFor="login-email"
          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
        >
          Email address
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          placeholder="you@restaurant.com"
          className={`w-full px-4 py-3.5 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
            errors.email
              ? 'border-[var(--destructive)] focus:outline-[var(--destructive)]'
              : 'border-slate-200 focus:border-[var(--primary)]'
          }`}
        />
        {errors.email && (
          <p id="login-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--destructive)]">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="login-password"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-bold text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
            placeholder="Enter your password"
            className={`w-full px-4 pr-12 py-3.5 min-h-[44px] rounded-2xl border bg-slate-50/70 text-sm text-[var(--foreground)] placeholder:text-slate-400 transition-colors focus:bg-white ${
              errors.password
                ? 'border-[var(--destructive)] focus:outline-[var(--destructive)]'
                : 'border-slate-200 focus:border-[var(--primary)]'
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
        {errors.password && (
          <p id="login-password-error" role="alert" className="mt-1.5 text-xs font-medium text-[var(--destructive)]">
            {errors.password}
          </p>
        )}
      </div>

      {/* Remember me */}
      <label className="flex items-center gap-3 cursor-pointer select-none min-h-[44px]">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="w-4 h-4 rounded border-slate-300 text-[var(--primary)] accent-[var(--primary)] cursor-pointer"
        />
        <span className="text-xs sm:text-sm font-medium text-slate-600">
          Remember me on this device
        </span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-70 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-[var(--primary)]/25 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin shrink-0" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Sign In</span>
            <ArrowRight size={16} className="shrink-0" />
          </>
        )}
      </button>
    </form>
  )
}
