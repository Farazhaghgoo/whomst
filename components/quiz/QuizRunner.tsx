'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ProgressBar } from './ProgressBar'
import { QuizCard, type ClientQuestion } from './QuizCard'

type Props = {
  questions: ClientQuestion[]
  guessSlug?: string | undefined
}

type Answer = { questionId: string; optionId: string }

const ADVANCE_DELAY_MS = 320

// Barely-there tints per category — 6% opacity so they read as mood not UI.
const CATEGORY_TINTS: Record<string, string> = {
  scenario: '#F59E0B0F',
  reaction: '#3B82F60F',
  wyr: '#8B5CF60F',
  pick: '#10B9810F',
}

export function QuizRunner({ questions, guessSlug }: Props) {
  const router = useRouter()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const current = questions[index]
  const total = questions.length
  const isLast = index === total - 1
  const canAdvance = current ? Boolean(answers[current.id]) : false

  const orderedAnswers = useMemo<Answer[]>(
    () =>
      questions
        .filter((q) => answers[q.id])
        .map((q) => ({ questionId: q.id, optionId: answers[q.id]! })),
    [questions, answers],
  )

  // Cancel any pending auto-advance when the question changes (e.g., user
  // clicks Back) so we don't double-advance.
  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
    }
  }, [index])

  // Pick an option AND auto-advance to the next question after a short
  // pulse-and-fade delay. Last question doesn't auto-submit — user has to
  // press "Reveal me" so the action feels intentional.
  function pick(optionId: string) {
    if (!current || submitting) return
    setAnswers((a) => ({ ...a, [current.id]: optionId }))
    if (!isLast) {
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
      advanceTimer.current = setTimeout(() => {
        setIndex((i) => Math.min(i + 1, total - 1))
      }, ADVANCE_DELAY_MS)
    }
  }

  // Keyboard nav: 1–4 to pick (auto-advances), Enter on last to submit,
  // Backspace to go back.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!current) return
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1
        const opt = current.options[idx]
        if (opt) pick(opt.id)
        return
      }
      if (e.key === 'Enter' && canAdvance && isLast) {
        e.preventDefault()
        void submit()
        return
      }
      if (e.key === 'Backspace' && index > 0) {
        e.preventDefault()
        setIndex((i) => Math.max(0, i - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id, canAdvance, isLast, index])

  async function submit() {
    if (orderedAnswers.length !== total) {
      setError('Some questions are unanswered.')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: orderedAnswers }),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        if (res.status === 429) {
          setError('Too many quizzes too fast. Try again in a bit.')
        } else {
          setError(data.error ?? 'Something went wrong. Try again.')
        }
        setSubmitting(false)
        return
      }
      const data = (await res.json()) as { code: string }
      const dest = guessSlug
        ? `/result/${data.code}?guess=${guessSlug}`
        : `/result/${data.code}`
      router.push(dest)
    } catch {
      setError('Network error. Try again.')
      setSubmitting(false)
    }
  }

  if (!current) return null

  const tint = CATEGORY_TINTS[current.category] ?? 'transparent'

  return (
    <div
      className="mx-auto flex w-full max-w-xl flex-col gap-10 px-6 py-10 sm:py-16 transition-colors duration-500"
      style={{ backgroundColor: tint }}
    >
      <ProgressBar current={index} total={total} />

      {/* `key` forces remount on question change so the slide-up animation
          replays cleanly between cards. */}
      <QuizCard
        key={current.id}
        question={current}
        selectedOptionId={answers[current.id] ?? null}
        onSelect={pick}
        disabled={submitting}
      />

      <div className="flex items-center justify-between gap-4">
        <Button
          variant="ghost"
          onClick={() => {
            if (advanceTimer.current) clearTimeout(advanceTimer.current)
            setIndex((i) => Math.max(0, i - 1))
          }}
          disabled={index === 0 || submitting}
        >
          ← Back
        </Button>

        {isLast ? (
          <Button onClick={submit} disabled={!canAdvance || submitting}>
            {submitting ? 'Diagnosing…' : 'Reveal me'}
          </Button>
        ) : (
          <Button
            onClick={() => {
              if (advanceTimer.current) clearTimeout(advanceTimer.current)
              setIndex((i) => Math.min(total - 1, i + 1))
            }}
            disabled={!canAdvance}
          >
            Next →
          </Button>
        )}
      </div>

      {error ? (
        <p className="text-center text-sm text-rarity-cursed" role="alert">
          {error}
        </p>
      ) : null}

      <p className="text-center text-xs text-ink-50">
        Tip: press 1–4 to choose. We auto-advance — backspace goes back.
      </p>
    </div>
  )
}
