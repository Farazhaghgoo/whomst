// Whomst scoring engine — pure functions, no I/O, fully unit-testable.
//
// Pipeline:
//   1. Start with a neutral profile (all traits at 5).
//   2. For each (question, chosen option), add the option's delta into the
//      profile and clamp each dimension to [0, 10].
//   3. Score the profile against every character via weighted cosine
//      similarity, plus a small rarity bonus to reduce convergence on
//      common archetypes.
//   4. Pick the best character. Ties are broken deterministically by hashing
//      the answer pattern, so identical inputs always yield identical results
//      (critical for shareable codes).

import { getCharacter } from '@/content'
import {
  RARITY_BONUS,
  TRAIT_KEYS,
  TRAIT_WEIGHTS,
  emptyVector,
  type Character,
  type TraitDelta,
  type TraitVector,
} from './types'

export type ScoredCharacter = {
  character: Character
  similarity: number
  rarityBonus: number
  total: number
}

// Magnitude scaler for option deltas. With 15 questions × ~4 trait pushes
// per option, raw deltas would saturate every dimension at 10 within a few
// questions, collapsing all profiles to (10,10,...). Scaling down lets the
// final profile actually land in distinct corners of trait space. Tune by
// running the diversity tests, not by feel.
const DELTA_SCALE = 0.5

export function applyDelta(profile: TraitVector, delta: TraitDelta): TraitVector {
  const next = { ...profile }
  for (const k of TRAIT_KEYS) {
    const d = delta[k]
    if (typeof d !== 'number') continue
    const v = next[k] + d * DELTA_SCALE
    next[k] = Math.max(0, Math.min(10, v))
  }
  return next
}

export function buildProfile(deltas: readonly TraitDelta[]): TraitVector {
  let profile = emptyVector()
  for (const d of deltas) {
    profile = applyDelta(profile, d)
  }
  return profile
}

// Weighted euclidean distance in trait space.
//
// Why euclidean instead of cosine: cosine measures angle (direction) and is
// invariant to magnitude. With many positively-weighted question deltas,
// profiles tend to saturate near (10,10,...) — at which point every character
// that is "generally positive" gets cosine ~0.95 to the profile, and the
// engine can't distinguish them. Euclidean cares about actual position, so a
// profile with loyalty=10 specifically lines up with the loyalty=10 character
// rather than every loyalty>5 character. Range [0, ~30] in practice; lower
// is better, hence the score function inverts.
export function weightedDistance(a: TraitVector, b: TraitVector): number {
  let acc = 0
  for (const k of TRAIT_KEYS) {
    const w = TRAIT_WEIGHTS[k]
    const d = a[k] - b[k]
    acc += w * d * d
  }
  return Math.sqrt(acc)
}

// Backwards-compatible alias for tests that still reference the old name.
export const weightedCosine = (a: TraitVector, b: TraitVector): number => {
  // Convert distance into a [0, 1] similarity-like score for callers that
  // expect "higher = better". Not a real cosine — just a shim.
  const d = weightedDistance(a, b)
  return Math.max(0, 1 - d / 40)
}

// Stable 32-bit hash (FNV-1a). Used as a tiebreaker so identical answer
// patterns always pick the same character even when two are within 1e-9 of
// each other on similarity. Not a security primitive — don't use for auth.
export function hashAnswerPattern(pattern: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < pattern.length; i += 1) {
    h ^= pattern.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

export type ScoreInput = {
  // Pairs of (questionId, optionId) — kept in this form so the tiebreaker hash
  // can be computed deterministically.
  answers: readonly { questionId: string; optionId: string }[]
  deltas: readonly TraitDelta[]
}

export function scoreAgainstCharacters(
  profile: TraitVector,
  answers: readonly { questionId: string; optionId: string }[],
  characters: readonly Character[],
): ScoredCharacter[] {
  // Sort answers for the tiebreaker so order doesn't matter.
  const sortedKey = [...answers]
    .sort((x, y) => x.questionId.localeCompare(y.questionId))
    .map((a) => `${a.questionId}:${a.optionId}`)
    .join('|')
  const tieHash = hashAnswerPattern(sortedKey)

  // Compute distances. Lower distance = better match. Rarity bonus reduces
  // the effective distance for rarer characters so they win ties.
  // `total` is "effective distance" — sort ASCENDING.
  const scored = characters.map((c): ScoredCharacter => {
    const distance = weightedDistance(profile, c.traitVector)
    const rarityBonus = RARITY_BONUS[c.rarity]
    return {
      character: c,
      similarity: distance, // legacy field name; this is now distance
      rarityBonus,
      total: distance - rarityBonus,
    }
  })

  scored.sort((a, b) => {
    if (a.total !== b.total) return a.total - b.total
    // Deterministic tiebreaker for genuine ties.
    const ha = hashAnswerPattern(`${tieHash}:${a.character.id}`)
    const hb = hashAnswerPattern(`${tieHash}:${b.character.id}`)
    return hb - ha
  })

  return scored
}

export type ScoreResult = {
  profile: TraitVector
  winner: Character
  ranked: ScoredCharacter[]
}

export function score(input: ScoreInput, characters: readonly Character[]): ScoreResult {
  const profile = buildProfile(input.deltas)
  const ranked = scoreAgainstCharacters(profile, input.answers, characters)
  const top = ranked[0]
  if (!top) throw new Error('Cannot score against empty character set')
  return { profile, winner: top.character, ranked }
}

// Convenience: pick "related" characters for the result page. Prefers the
// winner's declared bestFriend / nemesis when available, then fills with
// the next-highest-scoring character that isn't the winner — which gives
// the rare/legendary-feeling third slot organically.
export function pickRelated(
  result: ScoreResult,
): { bestie: Character; nemesis: Character; runnerUp: Character } | null {
  const winner = result.winner
  const bestie = getCharacter(winner.bestFriend)
  const nemesis = getCharacter(winner.nemesis)
  const runnerUp = result.ranked.find((r) => r.character.id !== winner.id)?.character
  if (!bestie || !nemesis || !runnerUp) return null
  return { bestie, nemesis, runnerUp }
}
