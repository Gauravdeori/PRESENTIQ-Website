import { LogoMark } from '@/components/site/Logo'
import { ReadMore } from '@/components/ui/ReadMore'
import { Reveal, RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { story, site } from '@/content/site'
import { cn } from '@/lib/cn'

/** Chapter 01 — concise problem summary, with full story and comparison table behind Read more. */
export function Story() {
  const { table } = story
  const last = table.columns.length - 1
  return (
    <section id="story" aria-labelledby="story-title" className="section-y">
      <div className="container-site flex flex-col gap-12 md:gap-16">
        {/* Opening summary */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <SectionHeading id="story-title" eyebrow={story.eyebrow} heading={story.heading} />
          </Reveal>
          <Reveal className="flex flex-col gap-5 lg:pt-9" delay={0.08}>
            <p className="m-0 text-[clamp(20px,2.1vw,26px)] leading-[1.35] font-medium tracking-[-0.02em] text-ink">
              {story.lead}
            </p>
            <p className="m-0 font-mono text-[13px] text-muted">
              Incubated at the {site.incubation.centreFull} (
              <span className="text-ink">{site.incubation.centre}</span>),{' '}
              {site.incubation.university}
            </p>
          </Reveal>
        </div>

        {/* The four key pain figures */}
        <RevealGroup
          as="ul"
          className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-8 gap-y-10 p-0"
        >
          {story.pains.map((pain) => (
            <RevealItem
              as="li"
              key={pain.figure}
              className="flex flex-col gap-3 border-t border-ink pt-5"
            >
              <p className="m-0 flex flex-col gap-1">
                <span className="font-mono text-[40px] leading-none tracking-[-0.04em]">
                  {pain.figure}
                </span>
                <span className="text-eyebrow text-muted">{pain.label}</span>
              </p>
              <p className="m-0 text-[15px] text-ink-soft">{pain.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Full story & comparison table (expanded on demand) */}
        <ReadMore label="Read full story & comparison" openLabel="Hide story & comparison">
          <div className="flex flex-col gap-12 border-t border-rule pt-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <div className="flex flex-col gap-4">
                <h3 className="m-0 text-[clamp(24px,2.6vw,34px)] leading-[1.08] font-semibold tracking-[-0.03em]">
                  {story.compare.heading}
                </h3>
                <p className="m-0 text-[15px] text-ink-soft">{story.compare.body}</p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="m-0 max-w-[620px] text-[16px] text-ink-soft">{story.origin}</p>
                <p className="m-0 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-rule-soft pt-4 font-mono text-[13px] text-muted">
                  <span>{story.team.lead}</span>
                  {story.team.people.map((p, i) => (
                    <span key={p.name}>
                      <span className="text-ink">{p.name}</span> ({p.role})
                      {i < story.team.people.length - 1 && ' and'}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* Phones: one card per criterion, Present IQ first */}
            <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
              {table.rows.map((row) => (
                <li
                  key={row.criterion}
                  className="overflow-hidden rounded-xl border border-rule bg-paper-raised"
                >
                  <p className="m-0 px-4 pt-4 pb-3 text-[15px] font-semibold">{row.criterion}</p>
                  <p className="m-0 flex items-start gap-2.5 bg-ink px-4 py-3 text-[15px] font-medium text-paper">
                    <LogoMark size={18} className="mt-px" />
                    <span>
                      <span className="sr-only">{table.columns[last]}: </span>
                      {row.values[last]}
                    </span>
                  </p>
                  <dl className="m-0 grid grid-cols-2 text-[13px]">
                    {row.values.slice(0, last).map((value, i) => (
                      <div key={i} className={cn('px-4 py-3', i > 0 && 'border-l border-rule-soft')}>
                        <dt className="font-mono text-[11px] tracking-[0.04em] text-muted uppercase">
                          {table.columns[i]}
                        </dt>
                        <dd className="m-0 mt-1 text-ink-soft">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <div
                className="overflow-x-auto rounded-2xl border border-rule bg-paper-raised"
                tabIndex={0}
                role="region"
                aria-label={table.caption}
              >
                <table className="w-full min-w-[780px] border-collapse text-[15px]">
                  <caption className="sr-only">{table.caption}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="w-[26%] px-[26px] py-[22px] text-left">
                        <span className="sr-only">{table.criteriaLabel}</span>
                      </th>
                      {table.columns.map((col, i) => (
                        <th
                          key={col}
                          scope="col"
                          className={cn(
                            'px-[26px] py-[22px] text-left',
                            i === last
                              ? 'bg-ink font-semibold text-paper'
                              : 'font-medium text-muted',
                          )}
                        >
                          {i === last ? (
                            <span className="flex items-center gap-2">
                              <LogoMark size={18} />
                              {col}
                            </span>
                          ) : (
                            col
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.criterion}>
                        <th
                          scope="row"
                          className="border-t border-rule-soft px-[26px] py-5 text-left font-medium"
                        >
                          {row.criterion}
                        </th>
                        {row.values.map((value, i) => (
                          <td
                            key={i}
                            className={cn(
                              'px-[26px] py-5',
                              i === last
                                ? 'border-t border-rule-dark bg-ink font-medium text-paper'
                                : 'border-t border-rule-soft text-muted',
                            )}
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </ReadMore>
      </div>
    </section>
  )
}
