import type { Character } from '@/lib/quiz/types'

type Props = { character: Character }

export function GuessBanner({ character }: Props) {
  const { emoji, bgColor, accentColor } = character.ogImageStyle
  return (
    <div
      className="border-b px-6 py-4"
      style={{ backgroundColor: `${accentColor}0E`, borderColor: `${accentColor}2A` }}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-2xl"
          style={{ backgroundColor: bgColor }}
        >
          {emoji}
        </div>
        <p className="text-sm text-ink-100">
          <span className="font-semibold text-ink">Someone thinks you&apos;re {character.name}.</span>
          {' '}Take the quiz and see if they&apos;re right.
        </p>
      </div>
    </div>
  )
}
