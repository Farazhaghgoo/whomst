import { describe, expect, it } from 'vitest'
import { questions } from '@/content'
import { sampleQuestions, seedFromString } from '@/lib/quiz/sampler'
import { TRAIT_KEYS, type Question } from '@/lib/quiz/types'

describe('sampler: small pool', () => {
  it('returns the full pool when n >= pool size', () => {
    const sampled = sampleQuestions({ pool: questions, n: 30 })
    expect(sampled.length).toBe(questions.length)
  })

  it('returned questions are sorted by id (canonical order)', () => {
    const sampled = sampleQuestions({ pool: questions })
    const ids = sampled.map((q) => q.id)
    expect(ids).toEqual([...ids].sort())
  })
})

describe('sampler: subsampling covers all traits', () => {
  // Build an inflated pool by duplicating questions with renamed ids.
  // (When the real pool grows we won't need this trick.)
  const fakePool: Question[] = []
  for (let i = 0; i < 6; i += 1) {
    for (const q of questions) {
      fakePool.push({ ...q, id: `${q.id}-${i}` })
    }
  }

  it('covers every trait dimension with the default n=30', () => {
    const sampled = sampleQuestions({ pool: fakePool, n: 30, seed: 'cover-test' })
    expect(sampled.length).toBe(30)
    const seen = new Set<string>()
    for (const q of sampled) {
      for (const o of q.options) {
        for (const k of TRAIT_KEYS) {
          if (typeof o.delta[k] === 'number' && o.delta[k] !== 0) seen.add(k)
        }
      }
    }
    expect(seen.size).toBe(TRAIT_KEYS.length)
  })

  it('is deterministic for a given seed', () => {
    const a = sampleQuestions({ pool: fakePool, n: 30, seed: 'same' })
    const b = sampleQuestions({ pool: fakePool, n: 30, seed: 'same' })
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id))
  })
})

describe('sampler: seedFromString', () => {
  it('produces stable seeds', () => {
    expect(seedFromString('abc')).toBe(seedFromString('abc'))
    expect(seedFromString('abc')).not.toBe(seedFromString('abd'))
  })
})
