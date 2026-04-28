import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ResultHero } from '@/components/result/ResultHero'
import { StatGrid } from '@/components/result/StatGrid'
import { TextBubble } from '@/components/result/TextBubble'
import { Moments } from '@/components/result/Moments'
import { RelatedCharacters } from '@/components/result/RelatedCharacters'
import { ShareButtons } from '@/components/result/ShareButtons'
import { NominateSection, type NominateChar } from '@/components/result/NominateSection'
import { GuessReveal, type CharLookup } from '@/components/result/GuessReveal'
import { Button } from '@/components/ui/button'
import { pickRelated } from '@/lib/quiz/engine'
import { scoreFromCode } from '@/lib/quiz/from-code'
import { getCharacterStats } from '@/lib/db/stats'
import { characters } from '@/content'

// ISR: re-render at most once an hour. Most-shared codes stay hot.
export const revalidate = 3600

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

type PageProps = { params: { code: string } }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const r = scoreFromCode(params.code)
    const url = `${SITE_URL}/result/${params.code}`
    const ogUrl = `${SITE_URL}/api/og/${params.code}`
    return {
      title: `I am ${r.winner.name}`,
      description: r.winner.tagline,
      alternates: { canonical: url },
      openGraph: {
        title: `I am ${r.winner.name} on Whomst`,
        description: r.winner.tagline,
        url,
        images: [{ url: ogUrl, width: 1200, height: 630 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: `I am ${r.winner.name} on Whomst`,
        description: r.winner.tagline,
        images: [ogUrl],
      },
    }
  } catch {
    return { title: 'Result not found' }
  }
}

export default async function ResultPage({ params }: PageProps) {
  let result
  try {
    result = scoreFromCode(params.code)
  } catch {
    notFound()
  }

  const [related, stats] = await Promise.all([
    Promise.resolve(pickRelated(result)),
    getCharacterStats(result.winner.id),
  ])

  const url = `${SITE_URL}/result/${params.code}`
  const storyUrl = `${SITE_URL}/api/og-story/${params.code}`
  const character = result.winner
  const accent = character.ogImageStyle.accentColor

  const rarityPhrase =
    stats && stats.share > 0
      ? `1 in ${Math.max(2, Math.round(1 / stats.share)).toLocaleString()} people get this`
      : null

  // Pre-compute data for client components (keeps the page ISR-friendly —
  // no searchParams on the server side).
  const nominateList: NominateChar[] = characters.map((c) => ({
    slug: c.slug,
    name: c.name,
    emoji: c.ogImageStyle.emoji,
    bgColor: c.ogImageStyle.bgColor,
  }))

  const charLookup: CharLookup = Object.fromEntries(
    characters.map((c) => [
      c.slug,
      {
        name: c.name,
        emoji: c.ogImageStyle.emoji,
        bgColor: c.ogImageStyle.bgColor,
        accentColor: c.ogImageStyle.accentColor,
      },
    ]),
  )

  return (
    <div className="relative min-h-dvh">
      {/* Character color wash — sits behind the content. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, ${accent}1F 0%, ${accent}0A 28%, transparent 60%)`,
        }}
      />
      {/* Top accent bar so the character color reads even at the fold. */}
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: accent }}
      />

      <main className="mx-auto flex max-w-2xl flex-col gap-14 px-6 pb-20 pt-16 sm:gap-16 sm:pt-24">
        <ResultHero character={character} />

        {/* Live rarity stat */}
        {rarityPhrase ? (
          <div className="flex justify-center">
            <span
              className="rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em]"
              style={{ borderColor: `${accent}44`, color: accent, backgroundColor: `${accent}12` }}
            >
              {rarityPhrase}
            </span>
          </div>
        ) : null}

        {/* Guess reveal — reads ?guess= client-side so ISR stays intact */}
        <GuessReveal
          winnerSlug={character.slug}
          winnerName={character.name}
          lookup={charLookup}
          accentColor={accent}
        />

        <section className="space-y-5 animate-slide-up">
          {character.description.split('\n\n').map((para, i) => (
            <p key={i} className="text-pretty text-lg leading-relaxed text-ink-100">
              {para}
            </p>
          ))}
        </section>

        <StatGrid character={character} />

        <Moments character={character} accentColor={accent} />

        <TextBubble fromName={character.name} message={character.ifTheyTexted} />

        {/* Share section */}
        <section
          className="rounded-3xl border p-6 shadow-sm sm:p-8"
          style={{
            borderColor: `${accent}33`,
            backgroundColor: `${accent}0F`,
          }}
        >
          <h2
            className="mb-2 font-serif text-3xl font-semibold sm:text-4xl"
            style={{ color: accent }}
          >
            Inflict this upon someone
          </h2>
          <p className="mb-5 text-sm text-ink-100">
            They earn the right to know which one they are.
          </p>
          <ShareButtons
            url={url}
            characterName={character.name}
            toxicTrait={character.toxicTrait}
            accentColor={accent}
          />

          {/* Instagram Stories save card */}
          <div className="mt-5 border-t pt-5" style={{ borderColor: `${accent}22` }}>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink-50">
              Save for your story
            </p>
            <a
              href={storyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:opacity-80"
              style={{ borderColor: `${accent}44`, color: accent, backgroundColor: `${accent}10` }}
            >
              <span>📲</span>
              <span>Save card (Instagram / Stories)</span>
            </a>
          </div>
        </section>

        {/* Nominate a friend */}
        <NominateSection characters={nominateList} siteUrl={SITE_URL} />

        {related ? (
          <section className="space-y-4">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">In their orbit</h2>
            <RelatedCharacters {...related} />
            {/* Compare link */}
            <p className="text-sm text-ink-100">
              <Link
                href={`/compare/${character.slug}/${related.bestie.slug}`}
                className="underline underline-offset-4 hover:text-ink transition"
              >
                See your compatibility with {related.bestie.name} →
              </Link>
            </p>
          </section>
        ) : null}

        <section className="flex flex-col items-center gap-5 border-t border-ink/10 pt-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-ink-50">Get a different one</p>
          <Link href="/quiz">
            <Button>Take it again</Button>
          </Link>
          <Link href="/characters" className="text-sm text-ink-50 hover:text-ink transition">
            Browse all characters →
          </Link>
        </section>
      </main>
    </div>
  )
}
