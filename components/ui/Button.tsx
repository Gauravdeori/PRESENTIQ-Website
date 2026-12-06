import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'outline' | 'inverse' | 'outline-dark'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:text-paper',
  secondary: 'border border-rule bg-paper-raised text-ink hover:border-ink',
  outline: 'border border-ink text-ink',
  inverse: 'bg-paper text-ink',
  'outline-dark': 'border border-muted text-paper hover:border-paper',
}

const sizes: Record<Size, string> = {
  md: 'rounded-md px-[18px] py-[11px] text-sm',
  lg: 'rounded-lg px-6 py-4 text-base',
}

export function buttonClasses({
  variant = 'primary',
  size = 'lg',
  className,
}: {
  variant?: Variant
  size?: Size
  className?: string
}) {
  return cn(
    'lift inline-flex min-h-11 items-center justify-center gap-2.5 font-medium no-underline',
    variants[variant],
    sizes[size],
    className,
  )
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  arrow?: boolean
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  arrow,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </Link>
  )
}
