// Decode a share code back into a full ScoreResult so the result page (and
// the OG image route) can render without ever needing a DB hit. The code
// itself contains every answer; the engine is pure; we just re-run it.

import { characters, questions } from '@/content'
import { decodeShareCode } from '@/lib/share/encode'
import { score, type ScoreResult } from './engine'

export function scoreFromCode(code: string): ScoreResult {
  const decoded = decodeShareCode(code, questions)
  const sortedQuestions = [...questions].sort((a, b) => a.id.localeCompare(b.id))

  const answers = decoded.answers.map((d) => {
    const q = sortedQuestions.find((x) => x.id === d.questionId)
    if (!q) throw new Error(`Decoded answer references unknown question: ${d.questionId}`)
    const opt = q.options[d.optionIndex]
    if (!opt) {
      throw new Error(`Decoded option index ${d.optionIndex} out of range for ${q.id}`)
    }
    return { questionId: q.id, optionId: opt.id, delta: opt.delta }
  })

  return score(
    {
      answers: answers.map((a) => ({ questionId: a.questionId, optionId: a.optionId })),
      deltas: answers.map((a) => a.delta),
    },
    characters,
  )
}
