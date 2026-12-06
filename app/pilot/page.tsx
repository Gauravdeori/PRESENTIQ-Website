import type { Metadata } from 'next'
import { RequestFlow } from '@/components/pilot/RequestFlow'
import { requestModes } from '@/content/pilot'
import { intents, type Intent } from '@/lib/validation'

type Props = { searchParams: Promise<{ intent?: string | string[] }> }

function readIntent(value: string | string[] | undefined): Intent {
  const v = Array.isArray(value) ? value[0] : value
  return (intents as readonly string[]).includes(v ?? '') ? (v as Intent) : 'pilot'
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const mode = requestModes[readIntent((await searchParams).intent)]
  return {
    title: mode.metaTitle,
    description: mode.metaDescription,
    alternates: { canonical: '/pilot' },
    openGraph: { url: '/pilot', title: mode.metaTitle, description: mode.metaDescription },
  }
}

export default async function PilotPage({ searchParams }: Props) {
  const intent = readIntent((await searchParams).intent)
  return (
    <section aria-labelledby="pilot-page-title" className="border-b border-rule bg-dots">
      <RequestFlow initialIntent={intent} />
    </section>
  )
}
