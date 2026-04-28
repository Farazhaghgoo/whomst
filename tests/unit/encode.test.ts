import { describe, expect, it } from 'vitest'
import { questions } from '@/content'
import { decodeShareCode, encodeShareCode } from '@/lib/share/encode'

describe('share-code codec', () => {
  it('encodes to exactly 8 base62 chars', () => {
    const answers = questions.map((q) => ({ questionId: q.id, optionId: q.options[0]!.id }))
    const code = encodeShareCode(questions, answers)
    expect(code).toHaveLength(8)
    expect(/^[0-9A-Za-z]{8}$/.test(code)).toBe(true)
  })

  it('round-trips: decode(encode(answers)) preserves the answer pattern', () => {
    const answers = questions.map((q, i) => ({
      questionId: q.id,
      optionId: q.options[i % q.options.length]!.id,
    }))
    const code = encodeShareCode(questions, answers)
    const decoded = decodeShareCode(code, questions)

    // Decoded gives us indices; check they map back to the original options.
    const sortedAnswers = [...answers].sort((a, b) => a.questionId.localeCompare(b.questionId))
    for (const [i, a] of decoded.answers.entries()) {
      const original = sortedAnswers[i]!
      const q = questions.find((x) => x.id === original.questionId)!
      const expectedIdx = q.options.findIndex((o) => o.id === original.optionId)
      expect(a.questionId).toBe(original.questionId)
      expect(a.optionIndex).toBe(expectedIdx)
    }
  })

  it('different answer patterns produce different codes', () => {
    const all0 = questions.map((q) => ({ questionId: q.id, optionId: q.options[0]!.id }))
    const all1 = questions.map((q) => ({ questionId: q.id, optionId: q.options[1]!.id }))
    expect(encodeShareCode(questions, all0)).not.toBe(encodeShareCode(questions, all1))
  })

  it('answer order does not affect the code (sorting is canonical)', () => {
    const answers = questions.map((q) => ({ questionId: q.id, optionId: q.options[2]!.id }))
    const reversed = [...answers].reverse()
    expect(encodeShareCode(questions, answers)).toBe(encodeShareCode(questions, reversed))
  })

  it('rejects malformed codes', () => {
    expect(() => decodeShareCode('abc', questions)).toThrow()
    expect(() => decodeShareCode('abcdef!', questions)).toThrow()
  })

  it('rejects encoding when an answer is missing', () => {
    const answers = questions.slice(0, 5).map((q) => ({
      questionId: q.id,
      optionId: q.options[0]!.id,
    }))
    expect(() => encodeShareCode(questions, answers)).toThrow()
  })
})
