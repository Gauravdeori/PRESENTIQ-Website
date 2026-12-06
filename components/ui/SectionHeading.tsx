import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Eyebrow } from './Eyebrow'

export function SectionHeading({
  id,
  eyebrow,
  heading,
  className,
  headingClassName,
  eyebrowClassName,
  children,
}: {
  id: string
  eyebrow: string
  heading: string
  className?: string
  headingClassName?: string
  eyebrowClassName?: string
  children?: ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <Eyebrow className={eyebrowClassName}>{eyebrow}</Eyebrow>
      <h2 id={id} className={cn('m-0 text-h2', headingClassName)}>
        {heading}
      </h2>
      {children}
    </div>
  )
}
