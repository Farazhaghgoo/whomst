import { NextResponse } from 'next/server'
import { questions } from '@/content'
import { sampleQuestions } from '@/lib/quiz/sampler'

export const runtime = 'edge'

// Returns the sampled questions with only the data the client needs to render
// the quiz: id, prompt, category, and option { id, label } pairs. Trait deltas
// stay server-side so the scoring algorithm isn't reverse-engineerable from
// network traffic.
export async function GET() {
  const sampled = sampleQuestions({ pool: questions, n: 30, seed: cryptoSeed() })
  const sanitized = sampled.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    category: q.category,
    options: q.options.map((o) => ({ id: o.id, label: o.label })),
  }))
  return NextResponse.json(
    { questions: sanitized },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

function cryptoSeed(): string {
  // Edge runtime has globalThis.crypto. Fall back to time-based on the off
  // chance it's not available (it always is in Next.js edge, but TS doesn't
  // know that without a lib reference).
  const c = (globalThis as { crypto?: Crypto }).crypto
  if (c?.randomUUID) return c.randomUUID()
  return `${Date.now()}-${Math.random()}`
}
