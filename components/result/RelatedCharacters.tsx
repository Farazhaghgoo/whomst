import Link from 'next/link'
import type { Character } from '@/lib/quiz/types'
import { CharacterPortrait } from './CharacterPortrait'

type Props = {
  bestie: Character
  nemesis: Character
  runnerUp: Character
}

export function RelatedCharacters({ bestie, nemesis, runnerUp }: Props) {
  const cards: { tag: string; character: Character }[] = [
    { tag: 'The bestie', character: bestie },
    { tag: 'The nemesis', character: nemesis },
    { tag: 'You almost got', character: runnerUp },
  ]
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <Link
          key={c.tag}
          href={`/character/${c.character.slug}`}
          className="group flex flex-col gap-3 rounded-2xl border border-ink/10 bg-parchment-50 p-5 transition hover:-translate-y-0.5 hover:border-ink/30 hover:bg-parchment-100"
        >
          <p
            className="text-xs uppercase tracking-[0.2em]"
            style={{ color: c.character.ogImageStyle.accentColor }}
          >
            {c.tag}
          </p>
          <CharacterPortrait
            photoUrl={c.character.photoUrl}
            illustrationUrl={c.character.illustrationUrl}
            alt={c.character.name}
            bgColor={c.character.ogImageStyle.bgColor}
            className="aspect-square w-full"
          />
          <p className="text-balance font-serif text-lg font-semibold leading-snug">
            {c.character.name}
          </p>
        </Link>
      ))}
    </section>
  )
}
