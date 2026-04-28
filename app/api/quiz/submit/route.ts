import { NextResponse, type NextRequest } from 'next/server'
import { characters, questions, getQuestion } from '@/content'
import { score } from '@/lib/quiz/engine'
import { encodeShareCode } from '@/lib/share/encode'
import { quizSubmissionSchema, type TraitDelta } from '@/lib/quiz/types'
import { hashIdentifier, makeRateLimiter } from '@/lib/redis/client'
import { prisma } from '@/lib/db/client'

// Node runtime so we can talk to Prisma. The engine itself is pure and would
// work at the edge, but Prisma's Postgres client doesn't.
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const rateLimit = makeRateLimiter('quiz-submit', 30, 3600)

export async function POST(req: NextRequest): Promise<Response> {
  // Rate limit by hashed IP. If Redis isn't configured this is a no-op.
  const rawIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  const ipHash = hashIdentifier(rawIp)
  const rl = await rateLimit.check(ipHash)
  if (!rl.success) {
    return NextResponse.json(
      { error: 'rate_limited', resetAt: rl.reset },
      { status: 429, headers: { 'Retry-After': String(Math.max(1, rl.reset - Date.now())) } },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  const parsed = quizSubmissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'invalid_payload', issues: parsed.error.issues },
      { status: 400 },
    )
  }

  // Resolve answers → deltas. Validate every (questionId, optionId) exists.
  const deltas: TraitDelta[] = []
  for (const a of parsed.data.answers) {
    const q = getQuestion(a.questionId)
    if (!q) {
      return NextResponse.json(
        { error: 'unknown_question', questionId: a.questionId },
        { status: 400 },
      )
    }
    const o = q.options.find((x) => x.id === a.optionId)
    if (!o) {
      return NextResponse.json(
        { error: 'unknown_option', questionId: a.questionId, optionId: a.optionId },
        { status: 400 },
      )
    }
    deltas.push(o.delta)
  }

  // Require all questions answered for v1 (15 of 15). Once we sample 30/80,
  // this becomes "must answer all sampled".
  if (parsed.data.answers.length !== questions.length) {
    return NextResponse.json(
      {
        error: 'incomplete',
        expected: questions.length,
        got: parsed.data.answers.length,
      },
      { status: 400 },
    )
  }

  const result = score(
    {
      answers: parsed.data.answers,
      deltas,
    },
    characters,
  )

  const code = encodeShareCode(questions, parsed.data.answers)

  // Best-effort persistence. If the DB is unreachable (local dev without
  // DATABASE_URL set), we still return the code so the quiz works end-to-end
  // without a database — the result page re-scores from the code anyway.
  try {
    const uaHash = hashIdentifier(req.headers.get('user-agent') ?? 'unknown')
    await prisma.quizSession.upsert({
      where: { code },
      create: {
        code,
        characterId: result.winner.id,
        traitVector: result.profile,
        ipHash,
        userAgentHash: uaHash,
      },
      update: {
        hitCount: { increment: 1 },
      },
    })
    await prisma.characterStat.upsert({
      where: { characterId: result.winner.id },
      create: { characterId: result.winner.id, count: 1 },
      update: { count: { increment: 1 } },
    })
  } catch (e) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[quiz/submit] persistence skipped:', (e as Error).message)
    }
    // Swallow the error: the result code is the source of truth.
  }

  return NextResponse.json({ code, character: { slug: result.winner.slug } })
}
