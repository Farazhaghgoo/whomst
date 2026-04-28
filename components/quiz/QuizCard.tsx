'use client'

import { cn } from '@/lib/cn'

export type ClientQuestion = {
  id: string
  prompt: string
  category: string
  options: { id: string; label: string }[]
}

type Props = {
  question: ClientQuestion
  selectedOptionId: string | null
  onSelect: (optionId: string) => void
  disabled?: boolean
}

const CATEGORY_LABELS: Record<string, string> = {
  scenario: 'a scenario',
  reaction: 'be honest',
  wyr: 'would you rather',
  pick: 'pick one',
}

export function QuizCard({ question, selectedOptionId, onSelect, disabled }: Props) {
  const categoryLabel = CATEGORY_LABELS[question.category] ?? question.category

  return (
    <div className="flex flex-col animate-fade-in">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.25em] text-ink-50">
        {categoryLabel}
      </p>
      <h2 className="mb-10 text-balance font-serif text-3xl font-semibold leading-[1.15] sm:text-[2.5rem]">
        {question.prompt}
      </h2>
      <ul className="grid gap-3">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOptionId === opt.id
          return (
            <li
              key={opt.id}
              className="animate-slide-up"
              style={{ animationDelay: `${idx * 40}ms`, animationFillMode: 'backwards' }}
            >
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSelect(opt.id)}
                className={cn(
                  'group flex w-full items-start gap-3 rounded-2xl border bg-parchment-50 px-5 py-4 text-left text-base transition-all duration-200',
                  'border-ink/15 hover:-translate-y-0.5 hover:border-ink/40 hover:bg-parchment-100',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40',
                  'disabled:opacity-60 disabled:hover:translate-y-0',
                  isSelected &&
                    'border-ink bg-ink text-parchment hover:bg-ink hover:border-ink scale-[1.01]',
                )}
                aria-pressed={isSelected}
              >
                <span
                  className={cn(
                    'mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-medium transition',
                    isSelected
                      ? 'bg-parchment text-ink'
                      : 'bg-ink/10 text-ink-50 group-hover:bg-ink/20',
                  )}
                >
                  {idx + 1}
                </span>
                <span className="text-pretty leading-snug">{opt.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
