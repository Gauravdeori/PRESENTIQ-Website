'use client'

import { useSearchParams } from 'next/navigation'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { requestModes } from '@/content/pilot'
import { site } from '@/content/site'
import { intents, type Intent } from '@/lib/validation'
import { PilotForm } from './PilotForm'

/**
 * The /pilot page: an intro that matches the chosen mode, and the form.
 * Switching mode in the form updates the intro and the URL, so a link to
 * /pilot?intent=demo always opens the demo form.
 */
export function RequestFlow({ initialIntent }: { initialIntent: Intent }) {
  // The URL is the source of truth, so a link to /pilot?intent=… while
  // already on the page (e.g. "Book a demo" in the header) switches mode.
  const param = useSearchParams().get('intent')
  const intent = (intents as readonly string[]).includes(param ?? '')
    ? (param as Intent)
    : initialIntent

  function changeIntent(next: Intent) {
    const url = new URL(window.location.href)
    url.searchParams.set('intent', next)
    window.history.replaceState(null, '', url)
  }

  const mode = requestModes[intent]

  return (
    <div className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-12 pt-[calc(var(--header-h)+48px)] pb-[56px] md:gap-16 md:pt-[calc(var(--header-h)+80px)] md:pb-[88px]">
      <div className="flex flex-col gap-6 md:sticky md:top-28">
        <Eyebrow>{mode.eyebrow}</Eyebrow>
        <h1
          id="pilot-page-title"
          className="m-0 text-[clamp(40px,5vw,68px)] leading-none font-semibold tracking-[-0.045em] text-balance"
        >
          {mode.heading}
        </h1>
        <p className="m-0 max-w-[460px] text-[17px] text-ink-soft">{mode.body}</p>
        <ol className="m-0 flex max-w-[460px] list-none flex-col border-t border-rule p-0">
          {mode.steps.map((step, i) => (
            <li key={step} className="flex gap-4 border-b border-rule py-4 text-[15px]">
              <span className="font-mono text-[13px] text-muted" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {step}
            </li>
          ))}
        </ol>
        {site.contactEmail && (
          <p className="m-0 text-[15px] text-ink-soft">
            Prefer email? Write to{' '}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-medium text-ink underline-offset-4"
            >
              {site.contactEmail}
            </a>
          </p>
        )}
      </div>
      <PilotForm intent={intent} onIntentChange={changeIntent} />
    </div>
  )
}
