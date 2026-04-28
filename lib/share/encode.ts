// Share-code codec.
//
// Encodes a quiz result as a short base62 string for sharing. The same answer
// pattern always produces the same code, which means:
//   - identical results across sessions get the same URL (free deduplication)
//   - the result page can be statically cached + revalidated by code
//   - we never store individual users' answers — the code IS the data
//
// Wire format (v2, up to 26 questions × 4 options each):
//   For each question (canonical order = sorted by question id), pack the
//   chosen option's index (0..3, 2 bits). N × 2 bits packed into a single
//   Number. JS Numbers are safe integers up to 2^53 − 1, so this supports
//   up to 26 questions (52 bits) without BigInt.
//
//   CODE_LENGTH=8 → 62^8 ≈ 2.18 × 10^14 → safely covers up to 23 questions
//   (2^46 ≈ 7 × 10^13 < 62^8).  At 20 questions we have ~200× headroom.

const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
const BASE = ALPHABET.length // 62
const CODE_LENGTH = 8

export type CodecAnswer = { questionId: string; optionIndex: number }

export type DecodedAnswers = {
  // Reconstructed (questionId, optionIndex) pairs in canonical sorted order.
  answers: CodecAnswer[]
}

function toBase62(n: number, length: number): string {
  let s = ''
  let x = n
  for (let i = 0; i < length; i += 1) {
    s = ALPHABET[x % BASE] + s
    x = Math.floor(x / BASE)
  }
  return s
}

function fromBase62(s: string): number {
  let n = 0
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i]!
    const v = ALPHABET.indexOf(ch)
    if (v < 0) throw new Error(`Invalid share-code character: ${ch}`)
    n = n * BASE + v
  }
  return n
}

export function encodeShareCode(
  // Caller must pass the question pool that was actually used. We don't
  // encode it — the canonical pool is implied — but we use it to derive
  // canonical ordering and option indices.
  pool: readonly { id: string; options: readonly { id: string }[] }[],
  answers: readonly { questionId: string; optionId: string }[],
): string {
  const sortedPool = [...pool].sort((a, b) => a.id.localeCompare(b.id))
  if (sortedPool.length === 0) throw new Error('Cannot encode: empty pool')
  if (sortedPool.length > 26) {
    throw new Error('Pool exceeds codec capacity (26 questions at 2 bits each = 52 bits).')
  }

  const answerMap = new Map(answers.map((a) => [a.questionId, a.optionId]))
  let bits = 0
  for (const q of sortedPool) {
    const chosen = answerMap.get(q.id)
    if (chosen === undefined) {
      throw new Error(`Cannot encode: missing answer for question ${q.id}`)
    }
    const idx = q.options.findIndex((o) => o.id === chosen)
    if (idx < 0) {
      throw new Error(`Cannot encode: option "${chosen}" not in question ${q.id}`)
    }
    if (idx > 3) throw new Error(`Codec assumes <=4 options per question, got ${idx + 1}`)
    bits = bits * 4 + idx
  }
  return toBase62(bits, CODE_LENGTH)
}

export function decodeShareCode(
  code: string,
  pool: readonly { id: string; options: readonly { id: string }[] }[],
): DecodedAnswers {
  if (code.length !== CODE_LENGTH) {
    throw new Error(`Invalid share-code length: expected ${CODE_LENGTH}, got ${code.length}`)
  }
  const sortedPool = [...pool].sort((a, b) => a.id.localeCompare(b.id))
  if (sortedPool.length > 26) {
    throw new Error('Pool exceeds codec capacity (26 questions).')
  }

  const n = fromBase62(code)
  const indices: number[] = []
  let x = n
  for (let i = 0; i < sortedPool.length; i += 1) {
    indices.unshift(x % 4)
    x = Math.floor(x / 4)
  }

  const answers: CodecAnswer[] = sortedPool.map((q, i) => {
    const idx = indices[i]!
    if (idx >= q.options.length) {
      throw new Error(`Decoded option index ${idx} out of range for question ${q.id}`)
    }
    return { questionId: q.id, optionIndex: idx }
  })
  return { answers }
}
