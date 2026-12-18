'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShieldCheck, FileText, ChevronRight, ArrowRight } from 'lucide-react'

export interface LegalSection {
  id: string
  number: string
  title: string
  summary: string
  paragraphs: string[]
}

interface LegalDocumentProps {
  badgeLabel: string
  title: string
  description: string
  lastUpdated: string
  sections: LegalSection[]
  crossLink?: {
    label: string
    href: string
  }
}

export default function LegalDocument({
  badgeLabel,
  title,
  description,
  lastUpdated,
  sections,
  crossLink,
}: LegalDocumentProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '')
  const [mobileTocOpen, setMobileTocOpen] = useState(false)

  useEffect(() => {
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
            break
          }
        }
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 }
    )

    for (const section of sections) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [sections])

  return (
    <div className="min-h-screen bg-[var(--background)] pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <header className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-[10px] font-black uppercase tracking-[0.25em] mb-6">
            <ShieldCheck size={14} className="shrink-0" />
            <span>{badgeLabel}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--foreground)] leading-[1.05] mb-6">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase tracking-widest text-slate-500 border-t border-slate-200/80 pt-6">
            <div>
              <span className="text-slate-400 mr-2">Last Updated:</span>
              <span className="text-[var(--foreground)]">{lastUpdated}</span>
            </div>
            {crossLink && (
              <Link
                href={crossLink.href}
                className="inline-flex items-center gap-1.5 text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors"
              >
                <span>{crossLink.label}</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
            )}
          </div>
        </header>

        {/* Mobile / Tablet Contents Navigation */}
        <div className="lg:hidden mb-10">
          <button
            type="button"
            aria-expanded={mobileTocOpen}
            aria-controls="mobile-legal-toc"
            onClick={() => setMobileTocOpen(!mobileTocOpen)}
            className="w-full flex items-center justify-between px-5 py-4 min-h-[44px] bg-white border border-slate-200/80 rounded-2xl text-xs font-black uppercase tracking-widest text-[var(--foreground)] shadow-sm"
          >
            <span className="flex items-center gap-2.5">
              <FileText size={16} className="text-[var(--primary)] shrink-0" />
              <span>Table of Contents</span>
            </span>
            <ChevronRight
              size={16}
              className={`shrink-0 transition-transform duration-200 ${mobileTocOpen ? 'rotate-90' : ''}`}
            />
          </button>

          {mobileTocOpen && (
            <nav
              id="mobile-legal-toc"
              aria-label={`${title} Sections`}
              className="mt-3 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm"
            >
              <ul className="space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition-colors ${
                        activeId === section.id
                          ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[var(--foreground)]'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-slate-400">{section.number}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* Main 2-Column Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28">
            <nav
              aria-label={`${title} Sections`}
              className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm"
            >
              <p className="px-3 pb-3 mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 border-b border-slate-100">
                Contents
              </p>
              <ul className="space-y-1">
                {sections.map((section) => {
                  const isActive = activeId === section.id
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-[var(--foreground)]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] shrink-0 ${
                            isActive ? 'text-[var(--primary)]' : 'text-slate-400'
                          }`}
                        >
                          {section.number}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>

          {/* Main Reading Column */}
          <div className="lg:col-span-8 space-y-6">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-28 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs font-black text-[var(--primary)] bg-[var(--primary)]/10 px-2.5 py-1 rounded-lg">
                    {section.number}
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {section.summary}
                  </span>
                </div>

                <h2
                  id={`${section.id}-heading`}
                  className="text-xl sm:text-2xl font-black tracking-tight text-[var(--foreground)] mb-4"
                >
                  {section.title}
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
