import { describe, expect, it } from 'vitest'
import { characters, questions } from '@/content'
import {
  applyDelta,
  buildProfile,
  hashAnswerPattern,
  score,
  weightedCosine,
} from '@/lib/quiz/engine'
import { TRAIT_KEYS, emptyVector, type TraitDelta } from '@/lib/quiz/types'

function pickFirstOption(qid: string) {
  const q = questions.find((x) => x.id === qid)!
  const o = q.options[0]!
  return { questionId: q.id, optionId: o.id, delta: o.delta }
}

describe('engine: vector math', () => {
  it('applyDelta clamps to [0, 10]', () => {
    const v = applyDelta(emptyVector(), { chaos: 100 })
    expect(v.chaos).toBe(10)
    const w = applyDelta(emptyVector(), { weirdness: -100 })
    expect(w.weirdness).toBe(0)
  })

  it('applyDelta only touches specified traits', () => {
    const v = applyDelta(emptyVector(), { chaos: 2 })
    for (const k of TRAIT_KEYS) {
      if (k === 'chaos') expect(v[k]).toBeGreaterThan(5) // scaled but applied
      else expect(v[k]).toBe(5)
    }
  })

  it('similarity of identical vectors is 1', () => {
    const c = characters[0]!
    expect(weightedCosine(c.traitVector, c.traitVector)).toBeCloseTo(1, 6)
  })

  it('similarity decreases as vectors diverge', () => {
    const a = characters[0]!.traitVector
    const b = characters[1]!.traitVector
    const sameSim = weightedCosine(a, a)
    const diffSim = weightedCosine(a, b)
    expect(diffSim).toBeLessThan(sameSim)
    expect(diffSim).toBeGreaterThanOrEqual(0)
  })
})

describe('engine: scoring is deterministic and stable', () => {
  it('same inputs produce same winner', () => {
    const answers = questions.map((q) => ({ questionId: q.id, optionId: q.options[0]!.id }))
    const deltas: TraitDelta[] = answers.map((a) => {
      const q = questions.find((x) => x.id === a.questionId)!
      return q.options.find((o) => o.id === a.optionId)!.delta
    })
    const r1 = score({ answers, deltas }, characters)
    const r2 = score({ answers, deltas }, characters)
    expect(r1.winner.id).toBe(r2.winner.id)
    expect(r1.profile).toEqual(r2.profile)
  })

  it('answer order does not affect the winner', () => {
    const a = pickFirstOption('q01')
    const b = pickFirstOption('q05')
    const c = pickFirstOption('q10')
    const forward = score(
      { answers: [a, b, c], deltas: [a.delta, b.delta, c.delta] },
      characters,
    )
    const reverse = score(
      { answers: [c, b, a], deltas: [c.delta, b.delta, a.delta] },
      characters,
    )
    expect(forward.winner.id).toBe(reverse.winner.id)
  })

  it('extreme weirdness profile gravitates to weird character', () => {
    // Force all the maximally-weird answers and check we don't land on the
    // most-normie character. Specific winner depends on weight choices, so
    // we just assert "not the lowest-weirdness character".
    const lowestWeirdness = [...characters].sort(
      (a, b) => a.traitVector.weirdness - b.traitVector.weirdness,
    )[0]!
    const deltas: TraitDelta[] = Array.from({ length: 5 }, () => ({ weirdness: 3 }))
    const profile = buildProfile(deltas)
    expect(profile.weirdness).toBe(10)
    const r = score(
      {
        answers: [{ questionId: 'q01', optionId: 'a' }],
        deltas,
      },
      characters,
    )
    expect(r.winner.id).not.toBe(lowestWeirdness.id)
  })
})

describe('engine: hash tiebreaker', () => {
  it('hashAnswerPattern is stable', () => {
    expect(hashAnswerPattern('hello')).toBe(hashAnswerPattern('hello'))
    expect(hashAnswerPattern('hello')).not.toBe(hashAnswerPattern('hellp'))
  })
})
