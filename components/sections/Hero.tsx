import type { CSSProperties } from 'react'
import { GeoFenceMap } from '@/components/art/GeoFenceMap'
import { HeroPixelBg } from '@/components/art/HeroPixelBg'
import { HeroStage } from '@/components/art/HeroStage'
import { PinCard } from '@/components/art/PinCard'
import { ButtonLink } from '@/components/ui/Button'
import { Check } from '@/components/ui/Check'
import { LiveDot } from '@/components/ui/Tag'
import { hero } from '@/content/site'
import { cn } from '@/lib/cn'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  const { art } = hero
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-rule bg-hero-glow pt-[calc(var(--header-h)+52px)] pb-[68px] md:pt-[calc(var(--header-h)+80px)] md:pb-[96px]"
    >
      <HeroPixelBg />
      <div className="relative z-10 container-site grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-center gap-12 lg:gap-16">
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
            className="m-0 text-[clamp(48px,6.4vw,94px)] leading-[0.95] font-semibold tracking-[-0.05em]"
          >
            {hero.headline.lead.split(' ').map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block enter-rise" style={d(50 + i * 45)}>
                {word}
                {' '}
              </span>
            ))}
            <span className="inline-block enter-rise" style={d(230)}>
              <span className="text-struck line-through decoration-accent decoration-[0.07em]">
                {hero.headline.struck}
              </span>
            </span>
          </h1>
          <p className="m-0 max-w-[520px] enter-rise text-[19px] leading-[1.55] text-ink-soft" style={d(260)}>
            {hero.lede}
          </p>
          <div className="flex enter-rise flex-wrap items-center gap-3.5" style={d(320)}>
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
            style={d(380)}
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

        {/* Composed interactive hero illustration */}
        <HeroStage steps={art.steps} ariaLabel={art.description}>
          <GeoFenceMap
            label={art.mapLabel}
            roomLabel={art.room.label}
            roomNumber={art.room.number}
            radius={art.radius}
            rejectedDistance={art.rejectedDistance}
            legend={art.legend}
            className="inset-[0_0_64px_20px] sm:inset-[0_0_68px_36px]"
          />

          {/* Verified check-in toast (inside fence) */}
          <div
            data-part="2"
            className="absolute top-[60px] left-0 z-10 hidden w-[min(226px,46%)] enter-rise flex-col gap-0.5 rounded-lg border border-l-[3px] border-rule border-l-success bg-paper-raised px-3.5 py-2.5 shadow-float sm:flex"
            style={d(660)}
          >
            <p className="m-0 flex items-center gap-1.5 text-[13px] font-semibold text-success-text">
              <Check strokeWidth={2.5} className="size-3.5" />
              {art.verified.title}
            </p>
            <p className="m-0 text-[12px] leading-snug text-ink-soft">{art.verified.body}</p>
          </div>

          {/* Rejected check-in toast (outside fence, clear of the 1.2 km vector) */}
          <div
            data-part="3"
            data-focus-ring="3"
            className="absolute top-12 right-2 z-10 flex w-[min(256px,72%)] enter-slide flex-col gap-1 rounded-lg border border-l-[3px] border-rule border-l-accent bg-paper-raised px-3.5 py-3 shadow-float sm:top-3.5 sm:right-3 sm:w-[min(264px,52%)]"
            style={d(820)}
          >
            <p className="m-0 text-[13px] font-semibold text-accent">{art.rejected.title}</p>
            <p className="m-0 text-[12px] leading-snug text-ink-soft">{art.rejected.body}</p>
          </div>

          {/* Live teacher session PIN card */}
          <PinCard
            {...art.session}
            className="absolute bottom-0 left-0 z-10 w-[min(356px,88%)] enter-rise"
            style={d(280)}
          />
        </HeroStage>
      </div>
    </section>
  )
}
