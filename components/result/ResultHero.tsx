import type { Character } from '@/lib/quiz/types'
import { CharacterPortrait } from './CharacterPortrait'
import { RarityBadge } from './RarityBadge'

type Props = {
  character: Character
  rarityLabel?: string | undefined
}

export function ResultHero({ character, rarityLabel }: Props) {
  return (
    <header className="flex flex-col items-center gap-8 text-center">
      <CharacterPortrait
        photoUrl={character.photoUrl}
        illustrationUrl={character.illustrationUrl}
        alt={character.name}
        bgColor={character.ogImageStyle.bgColor}
        className="aspect-square w-64 animate-fade-in sm:w-80"
      />

      <RarityBadge rarity={character.rarity} rarityLabel={rarityLabel} />

      <div className="flex flex-col gap-5">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-50">You are</p>
        <h1
          className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl"
          style={{ color: character.ogImageStyle.accentColor }}
        >
          {character.name}
        </h1>
        <p className="text-balance font-serif text-xl italic text-ink-100 sm:text-2xl">
          {character.tagline}
        </p>
      </div>
    </header>
  )
}
