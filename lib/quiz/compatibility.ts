import type { Character, TraitVector } from './types'
import { TRAIT_KEYS, TRAIT_WEIGHTS } from './types'

export type Compatibility = {
  score: number
  label: string
  headline: string
  body: string
  sharedTraits: string[]
}

function weightedCosine(a: TraitVector, b: TraitVector): number {
  let dot = 0
  let magA = 0
  let magB = 0
  for (const k of TRAIT_KEYS) {
    const w = TRAIT_WEIGHTS[k]
    dot += a[k] * b[k] * w * w
    magA += (a[k] * w) ** 2
    magB += (b[k] * w) ** 2
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB)
  return denom === 0 ? 0 : dot / denom
}

function sharedHighTraits(a: TraitVector, b: TraitVector, threshold = 7): string[] {
  return TRAIT_KEYS.filter((k) => a[k] >= threshold && b[k] >= threshold).slice(0, 4)
}

const READS = [
  {
    min: 0.92,
    label: 'Eerily similar',
    headline: 'Two of the exact same energy.',
    body: 'Statistically, you should not both exist in the same room. You either share an apartment in perfect harmony or you have already had one very specific argument about something minor that neither of you has fully let go of. There is no in-between.',
  },
  {
    min: 0.80,
    label: 'Strong alignment',
    headline: "Different enough to pretend you disagree.",
    body: "You understand each other without having to explain yourselves, which is either very comforting or slightly alarming depending on the day. Probably both. You've definitely finished each other's sentences in a way that made a third person uncomfortable.",
  },
  {
    min: 0.65,
    label: 'Complementary',
    headline: 'One keeps the lights on. The other finds something interesting in the dark.',
    body: "There's enough overlap to build something real, and enough difference to keep it interesting. You probably cover each other's blind spots without meaning to. The dynamic works in ways neither of you has fully articulated.",
  },
  {
    min: 0.50,
    label: 'Unexpected alliance',
    headline: 'You have exactly one thing in common and have built an entire friendship on it.',
    body: "Nobody watching from the outside fully understands it. That's fine. The friendship doesn't need to be explained. It just needs to keep working, which it somehow does.",
  },
  {
    min: 0,
    label: 'Chaotic pairing',
    headline: 'You have no business being friends and yet here you are.',
    body: "Against all odds, the energy works. Something about the contrast creates a third, entirely different vibe that neither of you would have on your own. A genuine mystery. Embrace it.",
  },
] as const

export function getCompatibility(c1: Character, c2: Character): Compatibility {
  const score = weightedCosine(c1.traitVector, c2.traitVector)
  const read = READS.find((r) => score >= r.min) ?? READS[READS.length - 1]!
  const sharedTraits = sharedHighTraits(c1.traitVector, c2.traitVector)
  return {
    score,
    label: read.label,
    headline: read.headline,
    body: read.body,
    sharedTraits,
  }
}
