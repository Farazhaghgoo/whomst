import { describe, expect, it } from 'vitest'
import { characters, questions, getCharacter, getQuestion } from '@/content'
import { TRAIT_KEYS } from '@/lib/quiz/types'

describe('content validation', () => {
  it('characters load (Zod + cross-reference checks pass at module load)', () => {
    expect(characters.length).toBeGreaterThan(0)
  })

  it('questions load', () => {
    expect(questions.length).toBeGreaterThan(0)
  })

  it('every character has all 12 trait dimensions in [0, 10]', () => {
    for (const c of characters) {
      for (const k of TRAIT_KEYS) {
        expect(c.traitVector[k]).toBeGreaterThanOrEqual(0)
        expect(c.traitVector[k]).toBeLessThanOrEqual(10)
      }
    }
  })

  it('lookups resolve by id and slug', () => {
    const first = characters[0]!
    expect(getCharacter(first.id)?.id).toBe(first.id)
    expect(getCharacter(first.slug)?.id).toBe(first.id)
    expect(getCharacter('nope-not-real')).toBeUndefined()
  })

  it('every question has exactly 4 options with unique ids', () => {
    for (const q of questions) {
      expect(q.options).toHaveLength(4)
      const ids = q.options.map((o) => o.id)
      expect(new Set(ids).size).toBe(4)
    }
    expect(getQuestion(questions[0]!.id)?.id).toBe(questions[0]!.id)
  })

  it('rarity tiers are spread across the launch set (not all common)', () => {
    const rarities = new Set(characters.map((c) => c.rarity))
    expect(rarities.size).toBeGreaterThan(1)
  })
})
