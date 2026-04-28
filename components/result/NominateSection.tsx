'use client'

import { useState } from 'react'

export type NominateChar = {
  slug: string
  name: string
  emoji: string
  bgColor: string
}

type Props = {
  characters: NominateChar[]
  siteUrl: string
}

export function NominateSection({ characters, siteUrl }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const guessLink = selected ? `${siteUrl}/quiz?guess=${selected}` : null
  const selectedChar = characters.find((c) => c.slug === selected)

  async function copyLink() {
    if (!guessLink) return
    try {
      await navigator.clipboard.writeText(guessLink)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = guessLink
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  async function shareLink() {
    if (!guessLink || !selectedChar) return
    const text = `i think you're "${selectedChar.name}". take this and tell me if i'm right:`
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: 'Whomst', text, url: guessLink })
      } catch {
        /* cancelled */
      }
    } else {
      void copyLink()
    }
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
          Now nominate a friend
        </h2>
        <p className="mt-2 text-sm text-ink-100">
          Pick which one they are. They'll see your guess before they take the quiz.
        </p>
      </div>

      <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
        {characters.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setSelected(selected === c.slug ? null : c.slug)}
            className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2 text-center transition ${
              selected === c.slug
                ? 'scale-[1.05] border-ink shadow-md'
                : 'border-ink/10 hover:border-ink/30 hover:bg-parchment-100'
            }`}
          >
            <div
              className="flex aspect-square w-full items-center justify-center rounded-xl text-xl"
              style={{ backgroundColor: c.bgColor }}
            >
              {c.emoji}
            </div>
            <p className="line-clamp-2 text-[9px] leading-tight text-ink-100">{c.name}</p>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-parchment transition hover:bg-ink-100 active:scale-[0.98]"
          >
            {copied ? '✓ Copied' : '📋 Copy guess link'}
          </button>
          <button
            type="button"
            onClick={shareLink}
            className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink/25 px-6 text-sm font-medium transition hover:bg-parchment-100 active:scale-[0.98]"
          >
            Send
          </button>
        </div>
      ) : (
        <p className="text-xs text-ink-50">Select a character above to generate your link.</p>
      )}
    </section>
  )
}
