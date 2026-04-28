import type { Metadata } from 'next'
import Link from 'next/link'
import { characters } from '@/content'
import { RarityBadge } from '@/components/result/RarityBadge'
import type { Rarity } from '@/lib/quiz/types'

export const metadata: Metadata = {
  title: 'All Characters — Whomst',
  description: `Browse all ${characters.length} personality types. One of them is definitely you.`,
}

const RARITY_ORDER: Rarity[] = ['common', 'uncommon', 'rare', 'legendary', 'cursed']

const RARITY_DESCRIPTIONS: Record<Rarity, string> = {
  common: 'Everyone knows at least three of these.',
  uncommon: 'You\'ve definitely met one. Might be you.',
  rare: 'A specific kind of person. Very specific.',
  legendary: 'Deeply improbable. Somehow real.',
  cursed: 'No further explanation available.',
}

export default function CharactersPage() {
  const byRarity = Object.fromEntries(
    RARITY_ORDER.map((r) => [r, characters.filter((c) => c.rarity === r)]),
  ) as Record<Rarity, typeof characters[number][]>

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-ink-50">The full cast</p>
        <h1 className="font-serif text-5xl font-semibold sm:text-7xl">All {characters.length} of them.</h1>
        <p className="mt-4 text-balance text-lg text-ink-100">
          One of these is you. You know it. Take the quiz to find out which one.
        </p>
        <Link
          href="/quiz"
          className="mt-6 inline-flex h-12 items-center rounded-full bg-ink px-8 text-sm font-medium text-parchment transition hover:bg-ink-100 active:scale-[0.98]"
        >
          Take the quiz →
        </Link>
      </div>

      <div className="flex flex-col gap-16">
        {RARITY_ORDER.map((rarity) => {
          const group = byRarity[rarity]
          if (!group || group.length === 0) return null
          return (
            <section key={rarity}>
              <div className="mb-6 flex items-center gap-4">
                <RarityBadge rarity={rarity} />
                <p className="text-sm text-ink-100">{RARITY_DESCRIPTIONS[rarity]}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {group.map((c) => {
                  const { bgColor, accentColor, emoji } = c.ogImageStyle
                  return (
                    <Link
                      key={c.id}
                      href={`/character/${c.slug}`}
                      className="group flex flex-col gap-3 rounded-2xl border border-ink/10 bg-parchment-50 p-3 transition hover:border-ink/30 hover:-translate-y-0.5 hover:shadow-sm"
                    >
                      <div
                        className="flex aspect-square w-full items-center justify-center rounded-xl text-4xl transition group-hover:scale-[1.04]"
                        style={{ backgroundColor: bgColor }}
                      >
                        {emoji}
                      </div>
                      <div>
                        <p
                          className="text-sm font-semibold leading-tight"
                          style={{ color: accentColor }}
                        >
                          {c.name}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-100">
                          {c.tagline}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      <div className="mt-20 text-center">
        <p className="mb-4 text-base text-ink-100">Don't know which one you are?</p>
        <Link
          href="/quiz"
          className="inline-flex h-12 items-center rounded-full bg-ink px-8 text-sm font-medium text-parchment transition hover:bg-ink-100 active:scale-[0.98]"
        >
          Take the quiz and find out
        </Link>
      </div>
    </main>
  )
}
