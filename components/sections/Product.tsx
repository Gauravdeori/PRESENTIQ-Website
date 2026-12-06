import { EligibilityBars } from '@/components/art/EligibilityBars'
import { RiskHeatmap } from '@/components/art/RiskHeatmap'
import { RoutineTable } from '@/components/art/RoutineTable'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal, RevealGroup } from '@/components/ui/Reveal'
import { RevealItem } from '@/components/ui/RevealItem'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { product } from '@/content/site'
import { cn } from '@/lib/cn'

export function Product() {
  const { admin, teacher, student } = product
  return (
    <section
      id="product"
      aria-labelledby="product-title"
      className="border-t border-rule section-y"
    >
      <div className="container-site flex flex-col gap-14">
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-end gap-8">
          <SectionHeading id="product-title" eyebrow={product.eyebrow} heading={product.heading} />
          <p className="m-0 max-w-[460px] text-[17px] text-ink-soft">{product.body}</p>
        </Reveal>

        <RevealGroup className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-5">
          {/* Admin — full width */}
          <RevealItem
            as="article"
            className="col-span-full grid card-hover grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-10 rounded-2xl border border-rule bg-paper-raised p-6 sm:p-9"
          >
            <div className="flex flex-col gap-[18px]">
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>{admin.eyebrow}</Eyebrow>
                <Tag>{admin.status}</Tag>
              </div>
              <h3 className="m-0 text-[26px] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[30px]">
                {admin.title}
              </h3>
              <p className="m-0 text-ink-soft">{admin.body}</p>
              <dl className="m-0 flex flex-col border-t border-rule-soft text-sm">
                {admin.stats.map((stat, i) => (
                  <div
                    key={stat.key}
                    className={cn(
                      'flex justify-between gap-4 py-3',
                      i < admin.stats.length - 1 && 'border-b border-rule-soft',
                      'risk' in stat && stat.risk && 'text-accent',
                    )}
                  >
                    <dt>{stat.label}</dt>
                    <dd className="m-0 text-right font-mono">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <RiskHeatmap />
          </RevealItem>

          {/* Teacher */}
          <RevealItem
            as="article"
            className="flex card-hover flex-col gap-6 rounded-2xl border border-rule bg-paper-raised p-6 sm:p-8"
          >
            <Eyebrow>{teacher.eyebrow}</Eyebrow>
            <RoutineTable />
            <div className="mt-auto flex flex-col gap-2">
              <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{teacher.title}</h3>
              <p className="m-0 text-[15px] text-ink-soft">{teacher.body}</p>
            </div>
          </RevealItem>

          {/* Student */}
          <RevealItem
            as="article"
            className="flex card-hover flex-col gap-6 rounded-2xl border border-rule bg-paper-raised p-6 sm:p-8"
          >
            <Eyebrow>{student.eyebrow}</Eyebrow>
            <EligibilityBars />
            <div className="mt-auto flex flex-col gap-2">
              <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{student.title}</h3>
              <p className="m-0 text-[15px] text-ink-soft">{student.body}</p>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
