import { registerGrid } from '@/content/sample-data'
import { cn } from '@/lib/cn'

/** Decorative P/A register motif for the pilot CTA. Cell styles live in globals.css. */
export function RegisterGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('register-grid grid grid-cols-[repeat(14,26px)] gap-1 select-none', className)}
    >
      {registerGrid.split('').map((mark, i) => (
        <span key={i} className={mark === 'A' ? 'a' : undefined}>
          {mark}
        </span>
      ))}
    </div>
  )
}
