import { cn } from '@/lib/cn'

export function Check({
  className,
  strokeWidth = 1.6,
}: {
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  )
}
