'use client'

import { useState, useEffect } from 'react'
import { ShieldCheck, FileText, ChevronRight, AlertCircle } from 'lucide-react'

interface PrivacySection {
  id: string
  number: string
  title: string
  summary: string
  paragraphs: string[]
  ownerReview?: string
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction and Scope',
    summary: 'How this policy applies to the ProwlerPOS public website and product previews.',
    paragraphs: [
      'This Privacy Policy describes how ProwlerPOS handles information in connection with the public ProwlerPOS website, product information pages, and demonstration booking interfaces.',
      'The current public web application is an informational and marketing site. Where sections describe point-of-sale, kitchen display, or hardware capabilities, those statements distinguish between what is implemented on this public site and what applies to the broader ProwlerPOS product.',
    ],
    ownerReview: 'Owner Review Required: Confirm legal entity name, registered business jurisdiction, and whether this policy covers both the marketing site and hosted POS tenants.',
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    summary: 'Categories of information that may be submitted through public forms.',
    paragraphs: [
      'When you interact with the Book Demo page or other contact forms on this website, you may voluntarily provide contact and business details such as your name, business name, email address, phone number, and operational requirements.',
      'We do not collect payment card numbers, government-issued identification, or live point-of-sale transaction records on the public marketing pages.',
    ],
    ownerReview: 'Owner Review Required: Confirm the exact form fields and backend submission endpoint used for /book-demo in production.',
  },
  {
    id: 'how-information-is-used',
    number: '03',
    title: 'How Information Is Used',
    summary: 'Operational purposes for processing submitted inquiries.',
    paragraphs: [
      'Information submitted through demonstration requests is used to respond to your inquiry, schedule product walkthroughs, and provide relevant information about ProwlerPOS.',
      'We do not sell personal information to third parties.',
    ],
  },
  {
    id: 'pos-transaction-data',
    number: '04',
    title: 'Point-of-Sale and Transaction Data',
    summary: 'Distinction between public website previews and live POS deployments.',
    paragraphs: [
      'The public ProwlerPOS website displays static product previews and illustrative interface mockups. No live customer orders, receipts, or payment transactions are processed on the public marketing routes.',
      'For merchants using the ProwlerPOS application, order, payment, and receipt data are governed by the merchant’s deployment configuration and applicable service terms.',
    ],
  },
  {
    id: 'customer-employee-info',
    number: '05',
    title: 'Customer and Employee Information',
    summary: 'Staff and customer data handling in merchant environments.',
    paragraphs: [
      'The public website does not maintain staff rosters, waiter accounts, or customer loyalty profiles.',
      'In a live ProwlerPOS deployment, businesses may configure staff profiles and customer records within their own operational environment.',
    ],
  },
  {
    id: 'local-storage-offline',
    number: '06',
    title: 'Local Storage and Offline Data',
    summary: 'Browser-local storage behaviour on the public site.',
    paragraphs: [
      'The public ProwlerPOS website relies primarily on standard browser rendering without requiring persistent local databases for marketing content.',
      'Where offline-capable POS or PWA features are enabled in future or dedicated application routes, operational state may be stored locally in the browser using Local Storage or IndexedDB.',
    ],
  },
  {
    id: 'cookies',
    number: '07',
    title: 'Cookies and Similar Technologies',
    summary: 'Use of essential browser storage and absence of unverified tracking.',
    paragraphs: [
      'This website uses only essential technical mechanisms required for routing, font delivery, and responsive interface behaviour.',
      'No third-party advertising trackers or unverified analytics scripts are embedded in the current public codebase.',
    ],
    ownerReview: 'Owner Review Required: Update this section if analytics, tag managers, or consent-management tools are added before production launch.',
  },
  {
    id: 'hardware-permissions',
    number: '08',
    title: 'Hardware and Device Permissions',
    summary: 'Browser hardware APIs and capability degradation.',
    paragraphs: [
      'The public marketing website does not request camera, USB, Serial, or Bluetooth permissions.',
      'In ProwlerPOS hardware-enabled workflows (such as barcode scanning or receipt printing), browser permissions are requested only when explicitly initiated by the user, and unsupported browsers degrade gracefully.',
    ],
  },
  {
    id: 'third-party-sharing',
    number: '09',
    title: 'Third-Party Services and Data Sharing',
    summary: 'External infrastructure and hosting dependencies.',
    paragraphs: [
      'The public website loads typography assets via Next.js font optimization and may be served through standard cloud hosting infrastructure.',
      'We do not share demo inquiry data with third-party data brokers.',
    ],
    ownerReview: 'Owner Review Required: List any CRM, email delivery, or hosting sub-processors used in production.',
  },
  {
    id: 'data-retention',
    number: '10',
    title: 'Data Retention',
    summary: 'How long inquiry records are kept.',
    paragraphs: [
      'Inquiry information is retained only for as long as necessary to fulfill the requested demonstration or follow-up communication, unless a longer retention period is required by law.',
    ],
    ownerReview: 'Owner Review Required: Specify exact retention durations for demo requests and operational logs.',
  },
  {
    id: 'data-security',
    number: '11',
    title: 'Data Security',
    summary: 'Technical and organizational safeguards.',
    paragraphs: [
      'We apply standard web security practices, including HTTPS transport encryption in production environments, to protect information transmitted through the website.',
      'No method of electronic transmission or storage is completely immune to risk, and we cannot guarantee absolute security.',
    ],
  },
  {
    id: 'user-rights',
    number: '12',
    title: 'User Privacy Rights',
    summary: 'Requesting access, correction, or deletion of your information.',
    paragraphs: [
      'Depending on your jurisdiction, you may have the right to request access to, correction of, or deletion of personal information you have provided to us.',
    ],
    ownerReview: 'Owner Review Required: Confirm applicable regional rights (e.g., GDPR, CCPA) and the dedicated privacy request workflow.',
  },
  {
    id: 'childrens-privacy',
    number: '13',
    title: "Children's Privacy",
    summary: 'Intended audience of ProwlerPOS.',
    paragraphs: [
      'ProwlerPOS is a business-to-business software platform intended for commercial operators and is not directed to individuals under the age of 16.',
    ],
  },
  {
    id: 'changes',
    number: '14',
    title: 'Changes to This Privacy Policy',
    summary: 'How updates are communicated.',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes in our product architecture, legal requirements, or operational practices. The "Last updated" date at the top of this page indicates when it was most recently revised.',
    ],
  },
  {
    id: 'contact',
    number: '15',
    title: 'Contact Information',
    summary: 'How to reach the ProwlerPOS team regarding privacy.',
    paragraphs: [
      'If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact the ProwlerPOS team through the official contact channels.',
    ],
    ownerReview: 'Owner Review Required: Insert verified privacy contact email address and physical mailing address before production publication.',
  },
]

export default function PrivacyContent() {
  const [activeId, setActiveId] = useState<string>(PRIVACY_SECTIONS[0].id)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)

  useEffect(() => {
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

    for (const section of PRIVACY_SECTIONS) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[var(--background)] pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <header className="max-w-3xl mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-[10px] font-black uppercase tracking-[0.25em] mb-6">
            <ShieldCheck size={14} className="shrink-0" />
            <span>Legal / Privacy</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--foreground)] leading-[1.05] mb-6">
            Privacy Policy
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            This document explains how ProwlerPOS handles information across our public website and how data responsibilities are structured for merchants using our point-of-sale platform.
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-widest text-slate-500 border-t border-slate-200/80 pt-6">
            <div>
              <span className="text-slate-400 mr-2">Effective Date:</span>
              <span className="text-[var(--foreground)]">Pending Owner Review</span>
            </div>
            <div>
              <span className="text-slate-400 mr-2">Last Updated:</span>
              <span className="text-[var(--foreground)]">December 18, 2026</span>
            </div>
          </div>
        </header>

        {/* Mobile / Tablet Contents Navigation */}
        <div className="lg:hidden mb-10">
          <button
            type="button"
            aria-expanded={mobileTocOpen}
            aria-controls="mobile-privacy-toc"
            onClick={() => setMobileTocOpen(!mobileTocOpen)}
            className="w-full flex items-center justify-between px-5 py-4 bg-white border border-slate-200/80 rounded-2xl text-xs font-black uppercase tracking-widest text-[var(--foreground)] shadow-sm"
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
              id="mobile-privacy-toc"
              aria-label="Privacy Policy Sections"
              className="mt-3 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm"
            >
              <ul className="space-y-1">
                {PRIVACY_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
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
              aria-label="Privacy Policy Sections"
              className="bg-white border border-slate-200/80 rounded-3xl p-5 pr-3 shadow-sm max-h-[calc(100vh-8.5rem)] max-h-[calc(100dvh-8.5rem)] overflow-y-auto prowler-scrollbar"
            >
              <p className="px-3 pb-3 mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 border-b border-slate-100">
                Contents
              </p>
              <ul className="space-y-1">
                {PRIVACY_SECTIONS.map((section) => {
                  const isActive = activeId === section.id
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-[var(--foreground)]'
                        }`}
                      >
                        <span className={`font-mono text-[10px] shrink-0 ${isActive ? 'text-[var(--primary)]' : 'text-slate-400'}`}>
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
          <div className="lg:col-span-8 space-y-8">
            {PRIVACY_SECTIONS.map((section) => (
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

                {section.ownerReview && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4 text-xs text-amber-900 leading-relaxed">
                    <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="font-medium">{section.ownerReview}</p>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
