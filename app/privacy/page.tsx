import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/LegalPage'
import { privacyPolicy } from '@/content/legal'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: privacyPolicy.summary,
  // Draft: keep out of search results until the final version is published.
  robots: { index: false, follow: true },
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} other={{ label: 'Terms of use', href: '/terms' }} />
}
