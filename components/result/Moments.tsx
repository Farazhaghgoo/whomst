import type { Character } from '@/lib/quiz/types'

type Props = { character: Character; accentColor: string }

const rows: { label: string; key: keyof Character }[] = [
  { label: 'In their natural habitat', key: 'inTheirNaturalHabitat' },
  { label: 'Signature move', key: 'signatureMove' },
  { label: 'Would never admit', key: 'wouldNeverAdmit' },
]

export function Moments({ character, accentColor }: Props) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Spotted in the wild</h2>
      <div className="flex flex-col gap-3">
        {rows.map(({ label, key }) => (
          <div
            key={key}
            className="rounded-2xl border px-5 py-4"
            style={{ borderColor: `${accentColor}33`, backgroundColor: `${accentColor}0A` }}
          >
            <p
              className="mb-1 text-xs font-medium uppercase tracking-[0.2em]"
              style={{ color: accentColor, opacity: 0.8 }}
            >
              {label}
            </p>
            <p className="text-pretty text-base leading-snug">
              {character[key] as string}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
