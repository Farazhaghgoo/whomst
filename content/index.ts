import {
  characterSchema,
  questionSchema,
  type Character,
  type Question,
} from '@/lib/quiz/types'
import { characters as rawCharacters } from './characters'
import { questions as rawQuestions } from './questions'

// Single load-time validation pass. Throws on any structural problem so the
// build fails loud rather than serving broken content. Imported by every
// consumer (engine, sampler, API routes), so this runs before anything else.

function validateCharacters(): readonly Character[] {
  const seenIds = new Set<string>()
  const seenSlugs = new Set<string>()
  const slugs = new Set<string>(rawCharacters.map((c) => c.slug))

  for (const c of rawCharacters) {
    const parsed = characterSchema.safeParse(c)
    if (!parsed.success) {
      throw new Error(
        `Invalid character "${c.id ?? '<missing id>'}": ${parsed.error.message}`,
      )
    }
    if (seenIds.has(c.id)) throw new Error(`Duplicate character id: ${c.id}`)
    if (seenSlugs.has(c.slug)) throw new Error(`Duplicate character slug: ${c.slug}`)
    seenIds.add(c.id)
    seenSlugs.add(c.slug)
  }

  // Cross-reference check after the set is populated.
  for (const c of rawCharacters) {
    if (!slugs.has(c.bestFriend)) {
      throw new Error(`Character "${c.slug}" bestFriend "${c.bestFriend}" doesn't exist`)
    }
    if (!slugs.has(c.nemesis)) {
      throw new Error(`Character "${c.slug}" nemesis "${c.nemesis}" doesn't exist`)
    }
    if (c.bestFriend === c.slug) {
      throw new Error(`Character "${c.slug}" cannot be its own bestFriend`)
    }
    if (c.nemesis === c.slug) {
      throw new Error(`Character "${c.slug}" cannot be its own nemesis`)
    }
  }

  return rawCharacters
}

function validateQuestions(): readonly Question[] {
  const seenIds = new Set<string>()

  for (const q of rawQuestions) {
    const parsed = questionSchema.safeParse(q)
    if (!parsed.success) {
      throw new Error(`Invalid question "${q.id ?? '<missing id>'}": ${parsed.error.message}`)
    }
    if (seenIds.has(q.id)) throw new Error(`Duplicate question id: ${q.id}`)
    seenIds.add(q.id)

    const optIds = new Set<string>()
    for (const o of q.options) {
      if (optIds.has(o.id)) {
        throw new Error(`Question "${q.id}" has duplicate option id: ${o.id}`)
      }
      optIds.add(o.id)
    }
  }

  return rawQuestions
}

export const characters: readonly Character[] = validateCharacters()
export const questions: readonly Question[] = validateQuestions()

// Lookup helpers used throughout the app. Built once at module load.
export const charactersBySlug: ReadonlyMap<string, Character> = new Map(
  characters.map((c) => [c.slug, c]),
)
export const charactersById: ReadonlyMap<string, Character> = new Map(
  characters.map((c) => [c.id, c]),
)
export const questionsById: ReadonlyMap<string, Question> = new Map(
  questions.map((q) => [q.id, q]),
)

export function getCharacter(slugOrId: string): Character | undefined {
  return charactersBySlug.get(slugOrId) ?? charactersById.get(slugOrId)
}

export function getQuestion(id: string): Question | undefined {
  return questionsById.get(id)
}
