import { ButtonLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'

export default function NotFound() {
  return (
    <section className="pt-[calc(var(--header-h)+72px)] pb-[72px] md:pt-[calc(var(--header-h)+120px)] md:pb-[120px]">
      <div className="container-site flex flex-col items-start gap-6">
        <Eyebrow>404 · Absent</Eyebrow>
        <h1 className="m-0 text-h2">This page didn’t check in.</h1>
        <ButtonLink href="/" arrow>
          Back to the homepage
        </ButtonLink>
      </div>
    </section>
  )
}
