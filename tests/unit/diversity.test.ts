import { describe, expect, it } from 'vitest'
import { characters, questions } from '@/content'
import { score } from '@/lib/quiz/engine'
import type { TraitDelta } from '@/lib/quiz/types'

// "Really works" check: the engine should produce distinguishably different
// winners for distinguishably different answer patterns. With 15 characters
// and sharper deltas, picking each option index uniformly across the whole
// quiz should land on different characters for different choices.

function answerAll(optionIndex: 0 | 1 | 2 | 3) {
  const answers = questions.map((q) => ({
    questionId: q.id,
    optionId: q.options[optionIndex]!.id,
  }))
  const deltas: TraitDelta[] = answers.map((a) => {
    const q = questions.find((x) => x.id === a.questionId)!
    return q.options.find((o) => o.id === a.optionId)!.delta
  })
  return score({ answers, deltas }, characters)
}

describe('engine: diversity across answer patterns', () => {
  it('all-option-A vs all-option-B vs all-option-C vs all-option-D produce distinct winners', () => {
    const winners = [answerAll(0), answerAll(1), answerAll(2), answerAll(3)].map(
      (r) => r.winner.id,
    )
    // We need at least 3 distinct outcomes across the 4 monotone patterns.
    // Hard to guarantee exactly 4 without overfitting deltas to characters,
    // but 3 demonstrates the engine isn't collapsing to one bucket.
    const unique = new Set(winners)
    expect(unique.size).toBeGreaterThanOrEqual(3)
  })

  it('different mixed answer patterns produce different winners', () => {
    // Use directional blocks rather than balanced cycles — balanced patterns
    // average to similar middling profiles and converge to the same character.
    const patterns: number[][] = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
      [0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3],
      [1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2],
    ]
    const winners = patterns.map((indices) => {
      const answers = questions.map((q, i) => ({
        questionId: q.id,
        optionId: q.options[indices[i]!]!.id,
      }))
      const deltas: TraitDelta[] = answers.map((a) => {
        const q = questions.find((x) => x.id === a.questionId)!
        return q.options.find((o) => o.id === a.optionId)!.delta
      })
      return score({ answers, deltas }, characters).winner.id
    })
    expect(new Set(winners).size).toBeGreaterThanOrEqual(3)
  })

  it('character cast fills more than one rarity tier in the most likely outcomes', () => {
    // Sample many random answer patterns and check that at least 3 different
    // rarity tiers show up as winners — guards against the rarity bonus being
    // too strong (everyone gets cursed) or too weak (no one ever does).
    const rng = mulberry32(42)
    const seen = new Set<string>()
    for (let trial = 0; trial < 50; trial += 1) {
      const answers = questions.map((q) => ({
        questionId: q.id,
        optionId: q.options[Math.floor(rng() * 4)]!.id,
      }))
      const deltas: TraitDelta[] = answers.map((a) => {
        const q = questions.find((x) => x.id === a.questionId)!
        return q.options.find((o) => o.id === a.optionId)!.delta
      })
      const w = score({ answers, deltas }, characters).winner
      seen.add(w.rarity)
    }
    expect(seen.size).toBeGreaterThanOrEqual(3)
  })
})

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
