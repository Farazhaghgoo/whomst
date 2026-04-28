'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

export type CharLookup = Record<string, { name: string; emoji: string; bgColor: string; accentColor: string }>

type Props = {
  winnerSlug: string
  winnerName: string
  lookup: CharLookup
  accentColor: string
}

function Inner({ winnerSlug, winnerName, lookup, accentColor }: Props) {
  const searchParams = useSearchParams()
  const guessSlug = searchParams.get('guess')

  if (!guessSlug) return null
  const guessed = lookup[guessSlug]
  if (!guessed) return null

  const isRight = guessSlug === winnerSlug

  return (
    <div
      className="rounded-2xl border px-5 py-4"
      style={{ borderColor: `${accentColor}40`, backgroundColor: `${accentColor}0C` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex size-12 shrink-0 items-center justify-center rounded-full text-2xl"
          style={{ backgroundColor: guessed.bgColor }}
        >
          {guessed.emoji}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: accentColor }}>
            {isRight ? 'They called it 👀' : 'Wrong guess'}
          </p>
          <p className="mt-1 text-base leading-snug text-ink">
            {isRight
              ? <>Someone guessed you were <strong>{guessed.name}</strong>. They were right. That's either impressive or alarming.</>
              : <>Someone guessed you were <strong>{guessed.name}</strong>. You're actually <strong>{winnerName}</strong>. Close enough to be embarrassing.</>
            }
          </p>
        </div>
      </div>
    </div>
  )
}

export function GuessReveal(props: Props) {
  return (
    <Suspense>
      <Inner {...props} />
    </Suspense>
  )
}
