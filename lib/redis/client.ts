import { Redis } from '@upstash/redis'
import { Ratelimit } from '@upstash/ratelimit'

// Returns null if Redis isn't configured, so local dev without an Upstash
// account still works — rate limits become no-ops, which is fine for dev.
function buildRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

export const redis = buildRedis()

export type RateLimitResult = {
  success: boolean
  remaining: number
  reset: number
}

// Sliding-window rate limiter factory. Pass a unique identifier per route.
// If Redis isn't configured, returns a check() that always allows.
export function makeRateLimiter(identifier: string, requests: number, windowSeconds: number) {
  if (!redis) {
    return {
      check: async (key: string): Promise<RateLimitResult> => {
        void key
        return { success: true, remaining: requests, reset: 0 }
      },
    }
  }

  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(requests, `${windowSeconds} s`),
    analytics: false,
    prefix: `ratelimit:${identifier}`,
  })

  return {
    check: async (key: string): Promise<RateLimitResult> => {
      const r = await limiter.limit(key)
      return { success: r.success, remaining: r.remaining, reset: r.reset }
    },
  }
}

// Hash an IP/UA so we can dedupe abuse without storing raw PII.
export function hashIdentifier(input: string): string {
  const salt = process.env.HASH_SALT ?? 'whomst-dev-salt'
  // Lightweight hash sufficient for rate-limit keying — not a secret.
  let h = 5381
  const combined = `${salt}:${input}`
  for (let i = 0; i < combined.length; i += 1) {
    h = ((h << 5) + h + combined.charCodeAt(i)) | 0
  }
  return (h >>> 0).toString(36)
}
