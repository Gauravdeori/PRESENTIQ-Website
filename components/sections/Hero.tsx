import type { CSSProperties } from 'react'
import { GeoFenceMap } from '@/components/art/GeoFenceMap'
import { PinCard } from '@/components/art/PinCard'
import { ButtonLink } from '@/components/ui/Button'
import { LiveDot } from '@/components/ui/Tag'
import { hero } from '@/content/site'
import { cn } from '@/lib/cn'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  const { art } = hero
  return (
    <section
      aria-labelledby="hero-title"
      className="border-b border-rule bg-dots pt-[calc(var(--header-h)+56px)] pb-[72px] md:pt-[calc(var(--header-h)+88px)] md:pb-[104px]"
    >
      <div className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] items-center gap-14">
        <div className="flex flex-col gap-7">
          <p
            className="m-0 flex enter-rise items-center gap-2.5 self-start rounded-full border border-rule bg-paper-raised py-[7px] pr-3.5 pl-2.5 font-mono text-xs tracking-[0.06em] text-ink-soft uppercase"
            style={d(0)}
          >
            <LiveDot />
            {hero.status}
          </p>
          <h1
            id="hero-title"
            className="m-0 text-[clamp(48px,6.6vw,96px)] leading-[0.95] font-semibold tracking-[-0.05em]"
          >
            {hero.headline.lead.split(' ').map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block enter-rise" style={d(80 + i * 60)}>
                {word}
                {' '}
              </span>
            ))}
            <span className="inline-block enter-rise" style={d(340)}>
              <span className="text-struck line-through decoration-accent decoration-[0.07em]">
                {hero.headline.struck}
              </span>
            </span>
          </h1>
          <p className="m-0 max-w-[520px] text-[19px] leading-[1.55] text-ink-soft">{hero.lede}</p>
          <div className="flex enter-rise flex-wrap items-center gap-3.5" style={d(460)}>
            <ButtonLink href={hero.primaryCta.href} arrow className="shadow-cta">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary" className="py-[15px]">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
              </svg>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
          <dl
            className="m-0 mt-2 grid max-w-[540px] enter-rise grid-cols-3 border-t border-rule"
            style={d(520)}
          >
            {hero.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  'flex flex-col-reverse justify-end pt-[18px]',
                  i === 0 ? 'pr-4' : 'border-l border-rule pl-4',
                  i === 1 && 'pr-4',
                )}
              >
                <dt className="mt-0.5 text-[13px] leading-snug text-muted">{stat.label}</dt>
                <dd className="m-0 font-mono text-[26px] tracking-[-0.03em]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Composed hero illustration */}
        <div role="img" aria-label={art.description} className="relative h-[500px] md:h-[580px]">
          <GeoFenceMap
            label={art.mapLabel}
            roomLabel={art.room.label}
            roomNumber={art.room.number}
            radius={art.radius}
            className="inset-[0_0_64px_36px]"
          />
          <div
            className="absolute top-16 right-3 flex w-[min(270px,72%)] enter-slide flex-col gap-1 rounded-lg border border-l-[3px] border-rule border-l-accent bg-paper-raised px-4 py-3.5 shadow-float sm:right-4"
            style={d(1700)}
          >
            <p className="m-0 text-sm font-semibold text-accent">{art.rejected.title}</p>
            <p className="m-0 text-[13px] text-ink-soft">{art.rejected.body}</p>
          </div>
          <PinCard
            {...art.session}
            className="absolute bottom-0 left-0 w-[min(360px,88%)] enter-rise"
            style={d(650)}
          />
        </div>
      </div>
    </section>
  )
}
