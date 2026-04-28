import { getCharacter } from '@/content'
import type { Character } from '@/lib/quiz/types'

type Props = { character: Character }

export function StatGrid({ character }: Props) {
  const friendName = getCharacter(character.bestFriend)?.name ?? character.bestFriend
  const stats: { label: string; value: string }[] = [
    { label: 'Theme song', value: character.themesong },
    { label: 'Toxic trait', value: character.toxicTrait },
    { label: 'Catchphrase', value: character.catchphrase },
    { label: 'Past life', value: character.pastLife },
    { label: 'Modern job', value: character.modernJob },
    { label: 'Best friend', value: friendName },
  ]

  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl border border-ink/10 bg-parchment-50 p-5">
          <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-ink-50">{s.label}</dt>
          <dd className="text-pretty text-base leading-snug">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}
