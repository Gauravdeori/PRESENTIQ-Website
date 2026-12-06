import type { ElementType, ReactNode } from 'react'

type Tag = 'div' | 'li' | 'article'

/** Child of a RevealGroup. A plain server component: the group animates it. */
export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: Tag
}) {
  const Component = as as ElementType
  return (
    <Component className={className} data-reveal="" data-reveal-item="">
      {children}
    </Component>
  )
}
