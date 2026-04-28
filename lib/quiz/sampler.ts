// Question sampler.
//
// For v1 (15 questions in the pool), this returns the full pool — there's no
// reason to subsample when every question is going to be useful. The function
// is structured so that when the pool grows toward the planned 80, we can
// switch on `n < pool.length` and start doing weighted sampling without
// touching callers.

import type { Question, Trait } from './types'
import { TRAIT_KEYS } from './types'

// Mulberry32: tiny seeded PRNG. Deterministic given a seed, so the sampler
// can be reproduced in tests without a global Math.random spy.
function mulberry32(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function seedFromString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

// Trait-coverage check: does the candidate sample's combined option-deltas
// touch every trait dimension at least once? If a sampled question pool
// can't possibly nudge the user along (say) "weirdness", results will be
// flat on that axis. We reject samples that fail this check.
function coversAllTraits(sample: readonly Question[]): boolean {
  const seen = new Set<Trait>()
  for (const q of sample) {
    for (const o of q.options) {
      for (const k of TRAIT_KEYS) {
        if (typeof o.delta[k] === 'number' && o.delta[k] !== 0) seen.add(k)
      }
    }
  }
  return seen.size === TRAIT_KEYS.length
}

export type SampleOptions = {
  pool: readonly Question[]
  n?: number
  seed?: string
}

export function sampleQuestions(opts: SampleOptions): readonly Question[] {
  const { pool, n = 30, seed = 'default' } = opts

  // Pool is too small to subsample meaningfully — return everything in stable
  // order. This is the v1 path.
  if (pool.length <= n) {
    const sorted = [...pool].sort((a, b) => a.id.localeCompare(b.id))
    return sorted
  }

  const rand = mulberry32(seedFromString(seed))

  // Try up to a few candidate samples; pick the first that covers all 12
  // traits. With a real 80-question pool this almost always succeeds on the
  // first try; the loop is cheap insurance.
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const shuffled = [...pool]
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1))
      const tmp = shuffled[i]!
      shuffled[i] = shuffled[j]!
      shuffled[j] = tmp
    }
    const candidate = shuffled.slice(0, n).sort((a, b) => a.id.localeCompare(b.id))
    if (coversAllTraits(candidate)) return candidate
  }

  // Fallback: return whatever we got. Coverage isn't strictly required for
  // a usable result — it just makes results crisper. Better to ship a quiz
  // than to refuse to.
  const fallback = [...pool].slice(0, n).sort((a, b) => a.id.localeCompare(b.id))
  return fallback
}
