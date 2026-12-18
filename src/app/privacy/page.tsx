import type { Metadata } from 'next'
import LegalDocument, { type LegalSection } from '@/components/legal/LegalDocument'

export const metadata: Metadata = {
  title: 'Privacy Policy — ProwlerPOS',
  description:
    'How ProwlerPOS handles information on this frontend portfolio and product demonstration website.',
  alternates: {
    canonical: '/privacy',
  },
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'about-this-project',
    number: '01',
    title: 'About This Project',
    summary: 'Portfolio and demonstration scope',
    paragraphs: [
      'ProwlerPOS is an independently maintained frontend portfolio and product demonstration project. It is designed to showcase interface design, responsive layout engineering, and interactive point-of-sale concepts.',
      'This website is not an operational commercial SaaS platform, and it does not process live restaurant orders, real payments, or commercial merchant accounts.',
    ],
  },
  {
    id: 'information-collection',
    number: '02',
    title: 'Information Collection',
    summary: 'Public forms and demonstration interfaces',
    paragraphs: [
      'The public pages on this website present static product previews and interactive demonstration interfaces. Any sample data shown in point-of-sale, kitchen display, or reporting previews is illustrative only.',
      'If you choose to submit information through a demonstration request form, that information is used solely to respond to your inquiry. Do not submit sensitive personal, financial, or payment card information through demonstration forms.',
    ],
  },
  {
    id: 'browser-storage-and-cookies',
    number: '03',
    title: 'Browser Storage and Cookies',
    summary: 'Local browser state',
    paragraphs: [
      'This website relies on standard browser capabilities for page routing, layout rendering, and interactive interface state. It does not embed third-party advertising trackers.',
      'Where interactive demonstration features store temporary preferences or sample state in your browser (such as Local Storage), that data remains on your device unless you clear it.',
    ],
  },
  {
    id: 'third-party-services',
    number: '04',
    title: 'Third-Party Services',
    summary: 'Hosting and asset delivery',
    paragraphs: [
      'Like most websites, this site may be served through standard cloud hosting infrastructure, which can automatically process basic technical request metadata (such as IP address and user-agent headers) to deliver pages reliably.',
      'Typography assets are loaded through Next.js font optimization. No third-party data brokers or advertising networks are integrated into this codebase.',
    ],
  },
  {
    id: 'your-privacy',
    number: '05',
    title: 'Your Privacy',
    summary: 'Managing browser data',
    paragraphs: [
      'You can clear any locally stored demonstration data at any time through your browser settings, or use private browsing modes to prevent local persistence.',
    ],
  },
  {
    id: 'changes-and-contact',
    number: '06',
    title: 'Changes and Contact',
    summary: 'Updates to this policy',
    paragraphs: [
      'This Privacy Policy may be updated as the ProwlerPOS portfolio project evolves. The "Last Updated" date at the top of this page reflects the most recent revision.',
      'For questions about this project, please use the official contact channels provided by the project owner.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalDocument
      badgeLabel="Legal / Privacy"
      title="Privacy Policy"
      description="A clear overview of how this ProwlerPOS portfolio and demonstration website handles browser state and visitor information."
      lastUpdated="December 18, 2026"
      sections={PRIVACY_SECTIONS}
      crossLink={{ label: 'Read Terms of Use', href: '/terms' }}
    />
  )
}
