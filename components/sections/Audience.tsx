import { Check } from '@/components/ui/Check'
import { Reveal, RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { audience } from '@/content/site'
import { cn } from '@/lib/cn'

/** Chapter 07 — the colleges Present IQ is built for (AISHE 2023–24 figures, cited). */
export function Audience() {
  return (
    <section id="who" aria-labelledby="who-title" className="border-t border-rule section-y">
      <div className="container-site flex flex-col gap-14">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal>
            <SectionHeading id="who-title" eyebrow={audience.eyebrow} heading={audience.heading} />
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl border border-rule bg-paper-raised p-7">
            <h3 className="m-0 mb-5 text-eyebrow font-normal text-muted">{audience.fit.title}</h3>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-[15px]">
              {audience.fit.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <figure className="m-0 flex flex-col gap-4">
          <RevealGroup
            as="ul"
            className="m-0 grid list-none border-y border-ink p-0 md:grid-cols-3"
          >
            {audience.stats.map((stat, i) => (
              <RevealItem
                as="li"
                key={stat.label}
                className={cn(
                  'flex flex-col gap-3 py-8 md:px-8',
                  i === 0 && 'md:pl-0',
                  i > 0 && 'border-t border-rule md:border-t-0 md:border-l',
                )}
              >
                <span className="font-mono text-[clamp(40px,4.4vw,60px)] leading-none tracking-[-0.045em]">
                  {stat.value}
                </span>
                <span className="max-w-[280px] text-[15px] text-ink-soft">{stat.label}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <figcaption className="font-mono text-xs text-muted">{audience.source}</figcaption>
        </figure>
      </div>
    </section>
  )
}
