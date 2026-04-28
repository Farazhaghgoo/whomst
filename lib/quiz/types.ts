import { z } from 'zod'

// ─────────────────────────────────────────────────────────────────────────────
// Trait dimensions
//
// The 12 axes the engine scores on. Order is load-bearing for the cosine
// similarity math — TRAIT_KEYS is the canonical iteration order. Don't reorder
// without a migration, since the trait-vector JSON in the DB references these
// keys by name (so adding new dimensions is safe; renaming/reordering is not).
// ─────────────────────────────────────────────────────────────────────────────

export const TRAIT_KEYS = [
  'chaos',
  'intellect',
  'empathy',
  'mischief',
  'loyalty',
  'vanity',
  'cynicism',
  'whimsy',
  'aggression',
  'introspection',
  'materialism',
  'weirdness',
] as const

export type Trait = (typeof TRAIT_KEYS)[number]

export type TraitVector = Record<Trait, number>

// Dimension weighting for cosine similarity. Signature traits (weirdness,
// chaos, whimsy) count for more so results feel personality-shaped instead of
// statistical-mean-shaped. Tune from here without touching engine code.
export const TRAIT_WEIGHTS: TraitVector = {
  chaos: 1.3,
  intellect: 1.0,
  empathy: 1.1,
  mischief: 1.0,
  loyalty: 1.0,
  vanity: 0.9,
  cynicism: 1.0,
  whimsy: 1.2,
  aggression: 0.9,
  introspection: 1.0,
  materialism: 0.8,
  weirdness: 1.4,
}

export const RARITIES = ['common', 'uncommon', 'rare', 'legendary', 'cursed'] as const
export type Rarity = (typeof RARITIES)[number]

// Rarity bonus subtracted from euclidean distance. Rarer characters get a
// small advantage so results don't all converge on the most-average
// characters, but values are deliberately small relative to typical
// distance gaps (~5–15 in trait-space units). The bonus should flip a
// genuine tie, not override a clear winner.
export const RARITY_BONUS: Record<Rarity, number> = {
  common: 0.0,
  uncommon: 0.4,
  rare: 0.8,
  legendary: 1.2,
  cursed: 1.6,
}

// ─────────────────────────────────────────────────────────────────────────────
// Zod schemas — drive both runtime validation and TS types.
// ─────────────────────────────────────────────────────────────────────────────

const traitVectorSchema: z.ZodType<TraitVector> = z.object(
  Object.fromEntries(TRAIT_KEYS.map((k) => [k, z.number().min(0).max(10)])) as Record<
    Trait,
    z.ZodNumber
  >,
) as z.ZodType<TraitVector>

// Per-answer delta vectors are partial — most answers only nudge 2–4 dims.
// Values in [-3, 3]; engine clamps the running profile to [0, 10] after each.
const traitDeltaSchema = z
  .object(
    Object.fromEntries(TRAIT_KEYS.map((k) => [k, z.number().min(-3).max(3)])) as Record<
      Trait,
      z.ZodNumber
    >,
  )
  .partial()

export type TraitDelta = z.infer<typeof traitDeltaSchema>

export const ogImageStyleSchema = z.object({
  bgColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'must be a 6-digit hex color'),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  emoji: z.string().min(1).max(8),
})

export type OgImageStyle = z.infer<typeof ogImageStyleSchema>

export const characterSchema = z.object({
  id: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'slug must be kebab-case'),
  name: z.string().min(1),
  tagline: z.string().min(1).max(120),
  rarity: z.enum(RARITIES),
  traitVector: traitVectorSchema,
  description: z.string().min(40),
  themesong: z.string().min(1),
  toxicTrait: z.string().min(1),
  catchphrase: z.string().min(1),
  pastLife: z.string().min(1),
  modernJob: z.string().min(1),
  bestFriend: z.string().min(1), // slug — validated by content/index.ts
  nemesis: z.string().min(1), // slug — validated by content/index.ts
  ifTheyTexted: z.string().min(1),
  // Three-line "moments" section — short, specific, screenshot-worthy.
  inTheirNaturalHabitat: z.string().min(1),
  signatureMove: z.string().min(1),
  wouldNeverAdmit: z.string().min(1),
  // Path to a real portrait under /public (e.g., /characters/cool-aunt.jpg).
  // Optional — falls back to illustrationUrl (the generated SVG) if missing
  // or 404s. Drop AI-generated portraits into public/characters/<slug>.jpg
  // and they appear automatically.
  photoUrl: z.string().optional(),
  illustrationUrl: z.string().min(1),
  ogImageStyle: ogImageStyleSchema,
})

export type Character = z.infer<typeof characterSchema>

export const answerOptionSchema = z.object({
  id: z.string().min(1), // stable, per-question (used in the encoded share code)
  label: z.string().min(1),
  delta: traitDeltaSchema,
})

export type AnswerOption = z.infer<typeof answerOptionSchema>

export const questionSchema = z.object({
  id: z.string().min(1),
  prompt: z.string().min(1),
  // Soft tag for the sampler so it can ensure variety in question types.
  category: z.enum(['scenario', 'wyr', 'pick', 'reaction']),
  options: z.array(answerOptionSchema).length(4),
})

export type Question = z.infer<typeof questionSchema>

// Public API for client → server submit payload. Just IDs — server does the math.
export const quizSubmissionSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        optionId: z.string().min(1),
      }),
    )
    .min(1)
    .max(60),
})

export type QuizSubmission = z.infer<typeof quizSubmissionSchema>

// Helpers ---------------------------------------------------------------------

export function emptyVector(): TraitVector {
  return TRAIT_KEYS.reduce<TraitVector>((acc, k) => {
    acc[k] = 5 // neutral starting point — engine moves us off this
    return acc
  }, {} as TraitVector)
}
