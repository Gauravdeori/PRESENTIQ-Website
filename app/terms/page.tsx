import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/LegalPage'
import { termsOfUse } from '@/content/legal'

export const metadata: Metadata = {
  title: 'Terms of use',
  description: termsOfUse.summary,
  // Draft: keep out of search results until the final version is published.
  robots: { index: false, follow: true },
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return <LegalPage doc={termsOfUse} other={{ label: 'Privacy policy', href: '/privacy' }} />
}
