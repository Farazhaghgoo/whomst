import Link from 'next/link'
import { characters } from '@/content'
import { RarityBadge } from '@/components/result/RarityBadge'

const TEASER_LINES: string[] = [
  'A door appears in your kitchen that wasn\'t there yesterday.',
  'When you say "I\'m fine," what\'s actually happening?',
  'A friend cancels 30 minutes before. Honest first reaction:',
  'You fail at something that mattered. The first 24 hours:',
  '$500 lands in your account by mistake. The bank won\'t notice for a week.',
]

// Handpicked preview — one per rarity tier, chosen for "THIS IS MY FRIEND" energy.
const PREVIEW_SLUGS = [
  'email-person',          // common — universal, good entry point
  '3am-goblin',            // uncommon — relatable at 2am
  'gifted-kid-burnout',    // rare — extremely viral, everyone knows one
  'chaos-librarian',       // rare — surprising and specific
  'ancient-mariner',       // legendary — intriguing, mysterious
  'raccoon-in-the-snacks', // cursed — funny, the one people screenshot
]

export default function LandingPage() {
  const preview = PREVIEW_SLUGS
    .map((slug) => characters.find((c) => c.slug === slug))
    .filter(Boolean) as typeof characters[number][]

  // Fallback: if slugs aren't found (e.g. content changes), just use first 6.
  const shown = preview.length >= 4 ? preview : characters.slice(0, 6)

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center gap-14 px-6 py-20 text-center">

      {/* Hero */}
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-50">
          A questionably useful diagnostic
        </p>
        <h1 className="font-serif text-7xl font-semibold leading-[0.9] tracking-tight sm:text-9xl">
          Whomst.
        </h1>
        <p className="max-w-xl text-balance font-serif text-2xl leading-snug text-ink-100 sm:text-3xl">
          20 questions. One specific, cursed character.
          <br />
          Regrettably, it will be you.
        </p>
      </div>

      {/* CTA */}
      <div className="flex flex-col items-center gap-3">
        <Link
          href="/quiz"
          className="rounded-full bg-ink px-10 py-5 text-base font-medium text-parchment transition hover:bg-ink-100 active:scale-[0.98] sm:text-lg"
        >
          Begin the diagnosis →
        </Link>
        <p className="text-xs text-ink-50">
          ~3 minutes · no signup · we don't want your data
        </p>
      </div>

      {/* Character preview */}
      <section className="w-full">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-ink-50">
          You might be one of these
        </p>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {shown.map((c) => (
            <li key={c.id}>
              <Link
                href={`/character/${c.slug}`}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-ink/10 bg-parchment-50 p-3 transition hover:border-ink/30 hover:-translate-y-0.5"
              >
                <div
                  className="flex aspect-square w-full items-center justify-center rounded-xl text-3xl transition group-hover:scale-[1.04]"
                  style={{ backgroundColor: c.ogImageStyle.bgColor }}
                >
                  {c.ogImageStyle.emoji}
                </div>
                <div className="w-full text-left">
                  <p className="line-clamp-2 text-[11px] font-medium leading-tight text-ink">
                    {c.name}
                  </p>
                  <div className="mt-1">
                    <RarityBadge rarity={c.rarity} />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-50">
          + {characters.length - shown.length} more.{' '}
          <Link href="/characters" className="underline underline-offset-4 hover:text-ink transition">
            Browse all {characters.length} →
          </Link>
        </p>
      </section>

      {/* Question teaser */}
      <section className="w-full max-w-xl">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-ink-50">
          A taste of what you're in for
        </p>
        <ul className="flex flex-col gap-2 text-left">
          {TEASER_LINES.map((line) => (
            <li
              key={line}
              className="rounded-xl border border-ink/10 bg-parchment-50 px-4 py-3 font-serif italic leading-snug text-ink-100"
            >
              &ldquo;{line}&rdquo;
            </li>
          ))}
        </ul>
      </section>

      {/* Footer note */}
      <p className="max-w-md text-balance text-xs text-ink-50">
        We collect nothing. Your result is encoded into the share URL — even we don't know which one you got.
      </p>
    </main>
  )
}
