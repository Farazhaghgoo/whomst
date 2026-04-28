import { questions, getCharacter } from '@/content'
import { sampleQuestions } from '@/lib/quiz/sampler'
import { QuizRunner } from '@/components/quiz/QuizRunner'
import { GuessBanner } from '@/components/quiz/GuessBanner'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Take the quiz',
  description: '20 questions. One result. Find out whomst.',
}

type PageProps = { searchParams: { guess?: string } }

export default function QuizPage({ searchParams }: PageProps) {
  const sampled = sampleQuestions({ pool: questions })
  const sanitized = sampled.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    category: q.category,
    options: q.options.map((o) => ({ id: o.id, label: o.label })),
  }))

  const guessSlug = searchParams.guess
  const guessedChar = guessSlug ? getCharacter(guessSlug) : null

  return (
    <main className="min-h-dvh">
      {guessedChar ? <GuessBanner character={guessedChar} /> : null}
      <QuizRunner questions={sanitized} guessSlug={guessSlug} />
    </main>
  )
}
