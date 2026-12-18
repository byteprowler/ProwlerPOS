import type { Metadata } from 'next'
import LegalDocument, { type LegalSection } from '@/components/legal/LegalDocument'

export const metadata: Metadata = {
  title: 'Terms of Use — ProwlerPOS',
  description:
    'Terms of Use for the ProwlerPOS frontend portfolio and product demonstration website.',
  alternates: {
    canonical: '/terms',
  },
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'about-prowlerpos',
    number: '01',
    title: 'About ProwlerPOS',
    summary: 'Portfolio and demonstration purpose',
    paragraphs: [
      'ProwlerPOS is an independently maintained frontend portfolio project created to demonstrate user interface design, responsive web engineering, and restaurant point-of-sale workflows.',
      'By accessing this website, you acknowledge that it is a product demonstration and not an operational commercial service.',
    ],
  },
  {
    id: 'use-of-the-website',
    number: '02',
    title: 'Use of the Website',
    summary: 'Informational and evaluation access',
    paragraphs: [
      'You may browse this website and interact with its demonstration pages for informational, evaluation, and portfolio review purposes.',
      'Please do not attempt to disrupt the website, probe its infrastructure, or submit automated spam through any public forms.',
    ],
  },
  {
    id: 'demonstration-functionality',
    number: '03',
    title: 'Demonstration Functionality',
    summary: 'Simulated and illustrative features',
    paragraphs: [
      'Product screens, point-of-sale workflows, kitchen display previews, and reporting examples shown on this site are simulated for demonstration purposes.',
      'Nothing on this website constitutes a live financial transaction, payment processing service, or commercial merchant agreement.',
    ],
  },
  {
    id: 'intellectual-property',
    number: '04',
    title: 'Intellectual Property',
    summary: 'Original work and third-party libraries',
    paragraphs: [
      'The original interface design, layout, and custom frontend code in ProwlerPOS are the work of the project author. Open-source frameworks, icons, and fonts used in the project remain subject to their respective licenses.',
    ],
  },
  {
    id: 'availability-and-limitations',
    number: '05',
    title: 'Availability and Limitations',
    summary: 'As-is demonstration state',
    paragraphs: [
      'Because this is an evolving portfolio project, pages and demonstration features may be updated, modified, or temporarily unavailable at any time without notice.',
    ],
  },
  {
    id: 'changes-and-contact',
    number: '06',
    title: 'Changes and Contact',
    summary: 'Updates to these terms',
    paragraphs: [
      'These Terms of Use may be revised as the project develops. The "Last Updated" date at the top of this page indicates the latest version.',
      'Questions regarding this project may be directed through the official contact channels provided by the project owner.',
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalDocument
      badgeLabel="Legal / Terms"
      title="Terms of Use"
      description="Simple, transparent terms governing the use of the ProwlerPOS portfolio and product demonstration website."
      lastUpdated="December 18, 2026"
      sections={TERMS_SECTIONS}
      crossLink={{ label: 'Read Privacy Policy', href: '/privacy' }}
    />
  )
}
