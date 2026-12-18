'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/landing-data'
import MagneticButton from '@/components/animations/MagneticButton'
import { Globe, Menu, X, ArrowRight, User } from 'lucide-react'
import { buttonTap } from '@/lib/animations'

type MenuPhase = 'CLOSED' | 'OPENING' | 'OPEN' | 'CLOSING'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [phase, setPhase] = useState<MenuPhase>('CLOSED')
  const pathname = usePathname()
  const [prevPathname, setPrevPathname] = useState(pathname)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const isExpanded = phase === 'OPENING' || phase === 'OPEN'
  const isVisible = phase !== 'CLOSED'

  const openMenu = useCallback(() => {
    setPhase((current) => {
      if (current === 'OPEN' || current === 'OPENING') return current
      return shouldReduceMotion ? 'OPEN' : 'OPENING'
    })
  }, [shouldReduceMotion])

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      // Release scroll lock immediately so anchor/route navigation never conflicts
      document.body.style.overflow = ''
      setPhase((current) => {
        if (current === 'CLOSED' || current === 'CLOSING') return current
        return shouldReduceMotion ? 'CLOSED' : 'CLOSING'
      })
      if (restoreFocus) {
        requestAnimationFrame(() => toggleRef.current?.focus())
      }
    },
    [shouldReduceMotion]
  )

  const toggleMenu = useCallback(() => {
    if (isExpanded) {
      closeMenu(false)
    } else {
      openMenu()
    }
  }, [isExpanded, closeMenu, openMenu])

  // Close mobile menu immediately when route changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    if (phase !== 'CLOSED') {
      setPhase('CLOSED')
    }
  }

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Dismiss on browser history navigation (popstate/hashchange) & desktop breakpoint transition
  useEffect(() => {
    if (!isVisible) return

    const handleHistoryOrHash = () => closeMenu(false)
    const desktopQuery = window.matchMedia('(min-width: 1280px)')
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) closeMenu(false)
    }

    window.addEventListener('popstate', handleHistoryOrHash)
    window.addEventListener('hashchange', handleHistoryOrHash)
    desktopQuery.addEventListener('change', handleViewportChange)

    return () => {
      window.removeEventListener('popstate', handleHistoryOrHash)
      window.removeEventListener('hashchange', handleHistoryOrHash)
      desktopQuery.removeEventListener('change', handleViewportChange)
    }
  }, [isVisible, closeMenu])

  // Body scroll lock & Escape-key dismissal while menu is open
  useEffect(() => {
    if (!isExpanded) {
      document.body.style.overflow = ''
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMenu(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isExpanded, closeMenu])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:pt-6 flex justify-center pointer-events-none"
      >
        <div
          className={`pointer-events-auto w-full max-w-6xl transition-all duration-500 rounded-3xl ${
            scrolled
              ? 'bg-white/80 backdrop-blur-xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-200/50 py-3 px-6'
              : 'bg-white py-4 px-8 border border-slate-100 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between gap-4 min-w-0">
            {/* Logo */}
            <Link
              href="/"
              onClick={() => closeMenu(false)}
              className="flex items-center gap-3 group shrink-0 whitespace-nowrap"
            >
              <div className="w-10 h-10 shrink-0 bg-[var(--foreground)] rounded-xl flex items-center justify-center transition-all duration-500 group-hover:bg-[var(--primary)] group-hover:rotate-6 shadow-lg shadow-black/5 group-hover:shadow-[var(--primary)]/20">
                <Globe size={20} className="text-white shrink-0" />
              </div>
              <span className="font-black text-xl text-[var(--foreground)] tracking-tighter uppercase whitespace-nowrap">
                ProwlerPOS
              </span>
            </Link>

            {/* Desktop Nav - Pill Style (xl: 1280px+ ensures single-line fit without compression) */}
            <nav
              aria-label="Primary"
              className="hidden xl:flex items-center gap-1 bg-slate-50/80 border border-slate-100 rounded-2xl px-1.5 py-1.5 backdrop-blur-sm shrink-0"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl whitespace-nowrap shrink-0 ${
                      active ? 'text-[var(--primary)]' : 'text-slate-500 hover:text-[var(--foreground)]'
                    }`}
                  >
                    <span className="relative z-10 whitespace-nowrap">{link.label}</span>
                    {active && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white rounded-xl border border-slate-200/40 shadow-sm -z-0"
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* CTA */}
            <div className="hidden xl:flex items-center gap-5 shrink-0">
              <Link
                href="/login"
                className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-[var(--foreground)] transition-colors uppercase tracking-widest whitespace-nowrap shrink-0"
              >
                <User size={14} className="shrink-0" />
                <span>Login</span>
              </Link>
              <MagneticButton strength={15}>
                <motion.div variants={buttonTap} whileHover="whileHover" whileTap="whileTap">
                  <Link
                    href="/book-demo"
                    className="px-6 py-3 text-[10px] font-black bg-[var(--primary)] text-white rounded-xl hover:bg-[var(--primary-hover)] transition-all shadow-xl shadow-[var(--primary)]/25 uppercase tracking-widest flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Book Demo</span>
                    <ArrowRight size={14} className="shrink-0" />
                  </Link>
                </motion.div>
              </MagneticButton>
            </div>

            {/* Mobile / Tablet toggle (44x44 minimum touch target) */}
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={isExpanded}
              aria-controls="mobile-nav-menu"
              aria-label={isExpanded ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 flex items-center justify-center rounded-xl bg-slate-50 text-[var(--foreground)] hover:bg-slate-100 active:scale-95 transition-all pointer-events-auto"
              onClick={toggleMenu}
            >
              {isExpanded ? <X size={20} strokeWidth={3} /> : <Menu size={20} strokeWidth={3} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile / Tablet Backdrop & Menu */}
      <AnimatePresence onExitComplete={() => setPhase('CLOSED')}>
        {isExpanded && (
          <>
            {/* Backdrop: isolates underlying page interactions and dismisses on tap/click */}
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
              aria-hidden="true"
              onClick={() => closeMenu(false)}
              className="fixed inset-0 z-40 xl:hidden bg-slate-950/20 backdrop-blur-[2px]"
            />

            <motion.div
              key="mobile-nav-panel"
              id="mobile-nav-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              onAnimationComplete={() => {
                setPhase((current) => (current === 'OPENING' ? 'OPEN' : current))
              }}
              className="fixed top-24 sm:top-28 left-4 right-4 z-50 xl:hidden bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-2xl rounded-[2.5rem] overflow-y-auto max-h-[calc(100vh-7.5rem)] max-h-[calc(100dvh-7.5rem)]"
            >
              <nav aria-label="Mobile" className="p-6 space-y-2">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => closeMenu(false)}
                      className={`flex items-center justify-between px-6 py-3.5 min-h-[44px] text-sm font-black rounded-2xl transition-all group active:scale-[0.99] ${
                        active
                          ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="uppercase tracking-widest">{link.label}</span>
                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-all ${
                          active
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                        }`}
                      />
                    </Link>
                  )
                })}
                <div className="pt-4 mt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <Link
                    href="/login"
                    onClick={() => closeMenu(false)}
                    className="flex items-center justify-center py-3.5 min-h-[44px] text-[10px] font-black text-slate-500 hover:text-[var(--foreground)] rounded-2xl hover:bg-slate-50 uppercase tracking-widest whitespace-nowrap transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/book-demo"
                    onClick={() => closeMenu(false)}
                    className="flex items-center justify-center py-3.5 min-h-[44px] text-[10px] font-black bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] rounded-2xl uppercase tracking-widest shadow-xl shadow-[var(--primary)]/20 whitespace-nowrap transition-colors"
                  >
                    Book Demo
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
