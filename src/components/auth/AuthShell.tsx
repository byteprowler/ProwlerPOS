import Link from 'next/link'
import { Globe, ArrowLeft, Info } from 'lucide-react'

interface AuthShellProps {
  badge: string
  title: string
  description: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export default function AuthShell({
  badge,
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] pt-32 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden">
      {/* Subtle background glow matching ProwlerPOS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[var(--primary)]/5 rounded-full blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Branding Column */}
        <div className="lg:col-span-5 text-center lg:text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group mb-8"
          >
            <div className="w-10 h-10 bg-[var(--foreground)] rounded-xl flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--primary)] shadow-md">
              <Globe size={20} className="text-white" />
            </div>
            <span className="font-black text-xl text-[var(--foreground)] tracking-tighter uppercase">
              ProwlerPOS
            </span>
          </Link>

          <div className="inline-flex lg:flex items-center justify-center lg:justify-start mb-4">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-[10px] font-black uppercase tracking-[0.25em]">
              {badge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--foreground)] leading-[1.08] mb-4">
            {title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
            {description}
          </p>

          <div className="inline-flex items-start gap-2.5 text-left rounded-2xl bg-white/80 border border-slate-200/80 p-4 text-xs text-slate-600 max-w-md mx-auto lg:mx-0">
            <Info size={16} className="text-[var(--primary)] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="font-bold text-[var(--foreground)]">Portfolio Demo:</span>{' '}
              This authentication flow is a frontend interface demonstration. No real accounts are created or authenticated, and passwords are never stored.
            </p>
          </div>

          <div className="mt-8 hidden lg:block">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[var(--foreground)] transition-colors"
            >
              <ArrowLeft size={14} className="shrink-0" />
              <span>Return to homepage</span>
            </Link>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-900/5">
            {children}
            {footer && (
              <div className="mt-6 pt-6 border-t border-slate-100 text-center text-xs sm:text-sm text-slate-500">
                {footer}
              </div>
            )}
          </div>

          <div className="mt-6 text-center lg:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[var(--foreground)] transition-colors"
            >
              <ArrowLeft size={14} className="shrink-0" />
              <span>Return to homepage</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
