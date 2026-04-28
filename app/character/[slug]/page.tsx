import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ResultHero } from '@/components/result/ResultHero'
import { StatGrid } from '@/components/result/StatGrid'
import { TextBubble } from '@/components/result/TextBubble'
import { Moments } from '@/components/result/Moments'
import { Button } from '@/components/ui/button'
import { characters, getCharacter } from '@/content'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }))
}

type PageProps = { params: { slug: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  const c = getCharacter(params.slug)
  if (!c) return { title: 'Character not found' }
  return {
    title: c.name,
    description: c.tagline,
  }
}

export default function CharacterPage({ params }: PageProps) {
  const character = getCharacter(params.slug)
  if (!character) notFound()
  const accent = character.ogImageStyle.accentColor

  return (
    <div className="relative min-h-dvh">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, ${accent}1F 0%, ${accent}0A 28%, transparent 60%)`,
        }}
      />
      <div className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: accent }} />

      <main className="mx-auto flex max-w-2xl flex-col gap-14 px-6 pb-20 pt-16 sm:gap-16 sm:pt-24">
        <ResultHero character={character} />

        <section className="space-y-5">
          {character.description.split('\n\n').map((para, i) => (
            <p key={i} className="text-pretty text-lg leading-relaxed text-ink-100">
              {para}
            </p>
          ))}
        </section>

        <StatGrid character={character} />

        <Moments character={character} accentColor={accent} />

        <TextBubble fromName={character.name} message={character.ifTheyTexted} />

        <section className="flex flex-col items-center gap-5 border-t border-ink/10 pt-12 text-center">
          <p className="text-balance font-serif text-xl">Curious if this is actually you?</p>
          <Link href="/quiz">
            <Button>Take the quiz</Button>
          </Link>
        </section>
      </main>
    </div>
  )
}
