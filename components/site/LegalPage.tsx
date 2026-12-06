import Link from 'next/link'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Tag } from '@/components/ui/Tag'
import type { LegalDoc } from '@/content/legal'

/** Long-form legal page: header, draft notice, sticky contents, numbered sections. */
export function LegalPage({
  doc,
  other,
}: {
  doc: LegalDoc
  other: { label: string; href: string }
}) {
  const contents = (
    <ol className="m-0 flex list-none flex-col border-l border-rule p-0 text-sm">
      {doc.sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="-ml-px flex min-h-11 items-center gap-3 border-l border-transparent pl-4 text-ink-soft no-underline transition-colors hover:border-ink hover:text-ink"
          >
            <span className="font-mono text-[11px] text-muted">
              {String(i + 1).padStart(2, '0')}
            </span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  )
  const otherLink = (
    <Link
      href={other.href}
      className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-rule underline-offset-4 hover:decoration-ink"
    >
      {other.label} <span aria-hidden="true">→</span>
    </Link>
  )

  return (
    <article className="pb-[72px] md:pb-[120px]">
      <header className="border-b border-rule bg-dots pt-[calc(var(--header-h)+56px)] pb-14 md:pt-[calc(var(--header-h)+88px)] md:pb-20">
        <div className="container-site flex max-w-[calc(880px+160px)] flex-col gap-6">
          <Eyebrow>{doc.eyebrow}</Eyebrow>
          <h1 className="m-0 text-[clamp(40px,5.4vw,72px)] leading-none font-semibold tracking-[-0.045em]">
            {doc.title}
          </h1>
          <p className="m-0 max-w-[640px] text-[19px] text-ink-soft">{doc.summary}</p>
          <p className="m-0 font-mono text-xs text-muted">Last updated {doc.updated}</p>
        </div>
      </header>

      <div className="container-site grid gap-12 pt-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20 lg:pt-16">
        {/* Phones: contents fold away so the policy starts on the first screen */}
        <details className="group rounded-xl border border-rule bg-paper-raised lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
            <span>
              On this page{' '}
              <span className="font-mono text-xs font-normal text-muted">
                · {doc.sections.length} sections
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-muted transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <nav aria-label="On this page" className="px-4 pb-3">
            {contents}
          </nav>
        </details>

        <nav
          aria-label="On this page"
          className="hidden lg:sticky lg:top-28 lg:block lg:self-start"
        >
          <p className="m-0 mb-3 text-eyebrow text-muted">On this page</p>
          {contents}
          {otherLink}
        </nav>

        <div className="flex max-w-[720px] flex-col gap-12">
          <div
            role="note"
            className="flex flex-col gap-2 rounded-xl border border-dashed border-muted bg-paper-raised p-5 sm:flex-row sm:items-start sm:gap-4"
          >
            <Tag tone="ink" className="self-start">
              Draft
            </Tag>
            <p className="m-0 text-[15px] text-ink-soft">{doc.draftNote}</p>
          </div>

          {doc.sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="flex flex-col gap-4"
            >
              <h2
                id={`${s.id}-title`}
                className="m-0 flex items-baseline gap-4 border-t border-rule pt-6 text-[26px] leading-tight font-semibold tracking-[-0.025em]"
              >
                <span aria-hidden="true" className="font-mono text-sm font-normal text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.title}
              </h2>
              {s.blocks.map((b, j) =>
                typeof b === 'string' ? (
                  <p key={j} className="m-0 text-[17px] leading-relaxed text-ink-soft">
                    {b}
                  </p>
                ) : (
                  <ul
                    key={j}
                    className="m-0 flex list-none flex-col gap-2.5 p-0 text-[17px] text-ink-soft"
                  >
                    {b.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[11px] block h-px w-3 shrink-0 bg-ink"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <div className="border-t border-rule pt-2 lg:hidden">{otherLink}</div>
        </div>
      </div>
    </article>
  )
}
