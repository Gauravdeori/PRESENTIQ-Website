/**
 * Basic fixed-window rate limiter, in memory. On Vercel each warm instance
 * keeps its own window, which is enough to blunt casual abuse of the pilot
 * form. Swap for a shared store (e.g. Upstash) if abuse becomes real.
 */
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

const hits = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(key: string, now = Date.now()) {
  const entry = hits.get(key)
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS })
    if (hits.size > 5000) prune(now)
    return { ok: true as const }
  }
  entry.count += 1
  if (entry.count > MAX_PER_WINDOW) {
    return { ok: false as const, retryAfterMs: entry.resetAt - now }
  }
  return { ok: true as const }
}

function prune(now: number) {
  for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key)
}
