import type { Metadata } from 'next'
import PrivacyContent from '@/components/privacy/PrivacyContent'

export const metadata: Metadata = {
  title: 'Privacy Policy — ProwlerPOS',
  description:
    'Learn how ProwlerPOS handles information on our public website and how data responsibilities are structured for point-of-sale deployments.',
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return <PrivacyContent />
}
