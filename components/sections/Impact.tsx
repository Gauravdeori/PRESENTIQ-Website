import { CountUp } from '@/components/ui/CountUp'
import { ReadMore } from '@/components/ui/ReadMore'
import { Reveal, RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { impact } from '@/content/site'
import { cn } from '@/lib/cn'

/** Chapter 05 — what Present IQ gives back, with detailed breakdown behind Read more. */
export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="border-t border-rule section-y">
      <div className="container-site flex flex-col gap-12">
        <Reveal className="max-w-[880px]">
          <SectionHeading id="impact-title" eyebrow={impact.eyebrow} heading={impact.heading} />
        </Reveal>

        <div className="flex flex-col gap-4">
          <RevealGroup
            as="ul"
            className="m-0 grid list-none overflow-hidden rounded-2xl border border-rule bg-paper-raised p-0 md:grid-cols-2"
          >
            {impact.stats.map((stat, i) => (
              <RevealItem
                as="li"
                key={stat.label}
                className={cn(
                  'flex flex-col gap-4 p-7 sm:p-9',
                  i > 0 && 'border-t border-rule-soft md:border-t-0 md:border-l',
                )}
              >
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="font-mono text-[clamp(52px,6vw,80px)] leading-none tracking-[-0.05em]"
                />
                <p className="m-0 text-[17px] leading-snug font-medium">{stat.label}</p>
                <p className="m-0 mt-auto font-mono text-xs text-muted">{stat.basis}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="m-0 font-mono text-xs text-muted">{impact.note}</p>
        </div>

        <ReadMore label="Read key benefits" openLabel="Hide benefits">
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
            {impact.points.map((point, i) => (
              <li key={point.title} className="flex gap-5 border-t border-ink pt-5">
                <span aria-hidden="true" className="font-mono text-[13px] text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 text-xl leading-tight font-semibold tracking-[-0.02em]">
                    {point.title}
                  </h3>
                  <p className="m-0 text-[15px] text-ink-soft">{point.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </ReadMore>
      </div>
    </section>
  )
}
