import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCharacter, characters } from '@/content'
import { getCompatibility } from '@/lib/quiz/compatibility'
import { RarityBadge } from '@/components/result/RarityBadge'
import { Button } from '@/components/ui/button'
import { CopyCompareLink } from './CopyCompareLink'

export const dynamic = 'force-static'

export function generateStaticParams() {
  // Pre-render known bestFriend/nemesis pairs at build time.
  const pairs: { slug1: string; slug2: string }[] = []
  for (const c of characters) {
    if (c.bestFriend) pairs.push({ slug1: c.slug, slug2: c.bestFriend })
    if (c.nemesis) pairs.push({ slug1: c.slug, slug2: c.nemesis })
  }
  return pairs
}

type PageProps = { params: { slug1: string; slug2: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  const c1 = getCharacter(params.slug1)
  const c2 = getCharacter(params.slug2)
  if (!c1 || !c2) return { title: 'Compare — Whomst' }
  return {
    title: `${c1.name} × ${c2.name} — Whomst`,
    description: getCompatibility(c1, c2).headline,
  }
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export default function ComparePage({ params }: PageProps) {
  const c1 = getCharacter(params.slug1)
  const c2 = getCharacter(params.slug2)
  if (!c1 || !c2) notFound()

  const compat = getCompatibility(c1, c2)
  const compareUrl = `${SITE_URL}/compare/${params.slug1}/${params.slug2}`

  return (
    <div className="relative min-h-dvh">
      <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <p className="mb-10 text-center text-xs uppercase tracking-[0.3em] text-ink-50">
          Personality compatibility read
        </p>

        {/* Side-by-side character cards */}
        <div className="grid grid-cols-2 gap-5 sm:gap-10">
          {[c1, c2].map((char) => {
            const { bgColor, accentColor, emoji } = char.ogImageStyle
            return (
              <Link
                key={char.id}
                href={`/character/${char.slug}`}
                className="group flex flex-col items-center gap-4 text-center"
              >
                <div
                  className="flex aspect-square w-full max-w-[200px] items-center justify-center rounded-3xl text-6xl transition group-hover:scale-[1.03] sm:text-8xl"
                  style={{ backgroundColor: bgColor }}
                >
                  {emoji}
                </div>
                <div>
                  <div className="mb-2">
                    <RarityBadge rarity={char.rarity} />
                  </div>
                  <h2
                    className="font-serif text-lg font-semibold leading-tight sm:text-xl"
                    style={{ color: accentColor }}
                  >
                    {char.name}
                  </h2>
                  <p className="mt-1 text-xs italic text-ink-100 sm:text-sm">{char.tagline}</p>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Divider */}
        <div className="my-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-ink/10" />
          <span className="text-xl text-ink-50">✦</span>
          <div className="h-px flex-1 bg-ink/10" />
        </div>

        {/* Compatibility read */}
        <div className="space-y-4 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-ink-50">
            {compat.label}
          </p>
          <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
            {compat.headline}
          </p>
          <p className="mx-auto max-w-lg text-base leading-relaxed text-ink-100">
            {compat.body}
          </p>
        </div>

        {/* Shared trait badges */}
        {compat.sharedTraits.length > 0 && (
          <div className="mt-8 space-y-3">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-ink-50">
              Shared energy
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {compat.sharedTraits.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-ink-50"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Share */}
        <div className="mt-12 rounded-3xl border border-ink/10 bg-parchment-50 p-6 text-center sm:p-8">
          <p className="mb-1 font-serif text-xl font-semibold">
            Send this to someone who needs to see it
          </p>
          <p className="mb-5 text-sm text-ink-100">
            If they disagree with the compatibility read they are wrong.
          </p>
          <CopyCompareLink url={compareUrl} />
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/quiz">
              <Button>Take the quiz</Button>
            </Link>
            <Link
              href="/characters"
              className="inline-flex h-10 items-center rounded-full border border-ink/20 px-5 text-sm font-medium transition hover:bg-parchment-100"
            >
              Browse all characters
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
